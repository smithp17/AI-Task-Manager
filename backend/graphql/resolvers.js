const User = require('../models/User');
const Task = require('../models/Task');
const authMiddleware = require('../middleware/auth');
const aiService = require('../services/aiService');
const { GraphQLError } = require('graphql');

const resolvers = {
  Query: {
    // Get current user
    me: authMiddleware.requireAuth(async (parent, args, { user }) => {
      return user;
    }),

    // Get all tasks for current user
    tasks: authMiddleware.requireAuth(async (parent, args, { user }) => {
      return await Task.find({ createdBy: user.id })
        .populate('createdBy')
        .sort({ createdAt: -1 });
    }),

    // Get single task by ID
    task: authMiddleware.requireAuth(async (parent, { id }, { user }) => {
      const task = await Task.findOne({ _id: id, createdBy: user.id })
        .populate('createdBy');
      
      if (!task) {
        throw new GraphQLError('Task not found', {
          extensions: { code: 'NOT_FOUND' }
        });
      }
      
      return task;
    }),

    // Get tasks by category
    tasksByCategory: authMiddleware.requireAuth(async (parent, { category }, { user }) => {
      return await Task.find({ createdBy: user.id, category })
        .populate('createdBy')
        .sort({ createdAt: -1 });
    }),

    // Get tasks by priority
    tasksByPriority: authMiddleware.requireAuth(async (parent, { priority }, { user }) => {
      return await Task.find({ createdBy: user.id, priority })
        .populate('createdBy')
        .sort({ createdAt: -1 });
    }),

    // AI: Get task suggestions
    getTaskSuggestions: authMiddleware.requireAuth(async (parent, { description }, { user }) => {
      try {
        return await aiService.generateTaskSuggestions(description);
      } catch (error) {
        throw new GraphQLError('Failed to generate task suggestions', {
          extensions: { code: 'AI_SERVICE_ERROR' }
        });
      }
    }),

    // AI: Optimize task list
    optimizeTaskList: authMiddleware.requireAuth(async (parent, { tasks }, { user }) => {
      try {
        return await aiService.optimizeTaskList(tasks);
      } catch (error) {
        throw new GraphQLError('Failed to optimize task list', {
          extensions: { code: 'AI_SERVICE_ERROR' }
        });
      }
    })
  },

  Mutation: {
    // Register new user
    register: async (parent, { input }) => {
      try {
        // Check if user already exists
        const existingUser = await User.findOne({
          $or: [{ email: input.email }, { username: input.username }]
        });

        if (existingUser) {
          throw new GraphQLError('User with this email or username already exists', {
            extensions: { code: 'USER_EXISTS' }
          });
        }

        // Create new user
        const user = new User(input);
        await user.save();

        // Generate token
        const token = authMiddleware.generateToken(user.id);

        return {
          token,
          user
        };
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError('Failed to register user', {
          extensions: { code: 'REGISTRATION_FAILED' }
        });
      }
    },

    // Login user
    login: async (parent, { input }) => {
      try {
        // Find user by email
        const user = await User.findOne({ email: input.email });
        
        if (!user) {
          throw new GraphQLError('Invalid email or password', {
            extensions: { code: 'INVALID_CREDENTIALS' }
          });
        }

        // Check password
        const isValid = await user.comparePassword(input.password);
        
        if (!isValid) {
          throw new GraphQLError('Invalid email or password', {
            extensions: { code: 'INVALID_CREDENTIALS' }
          });
        }

        // Generate token
        const token = authMiddleware.generateToken(user.id);

        return {
          token,
          user
        };
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError('Failed to login', {
          extensions: { code: 'LOGIN_FAILED' }
        });
      }
    },

    // Create new task
    createTask: authMiddleware.requireAuth(async (parent, { input }, { user }) => {
      try {
        const task = new Task({
          ...input,
          createdBy: user.id
        });

        await task.save();
        await task.populate('createdBy');

        return task;
      } catch (error) {
        throw new GraphQLError('Failed to create task', {
          extensions: { code: 'TASK_CREATION_FAILED' }
        });
      }
    }),

    // Update task
    updateTask: authMiddleware.requireAuth(async (parent, { id, input }, { user }) => {
      try {
        const task = await Task.findOneAndUpdate(
          { _id: id, createdBy: user.id },
          { ...input },
          { new: true, runValidators: true }
        ).populate('createdBy');

        if (!task) {
          throw new GraphQLError('Task not found', {
            extensions: { code: 'NOT_FOUND' }
          });
        }

        return task;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError('Failed to update task', {
          extensions: { code: 'TASK_UPDATE_FAILED' }
        });
      }
    }),

    // Delete task
    deleteTask: authMiddleware.requireAuth(async (parent, { id }, { user }) => {
      try {
        const task = await Task.findOneAndDelete({ _id: id, createdBy: user.id });
        
        if (!task) {
          throw new GraphQLError('Task not found', {
            extensions: { code: 'NOT_FOUND' }
          });
        }

        return true;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError('Failed to delete task', {
          extensions: { code: 'TASK_DELETION_FAILED' }
        });
      }
    }),

    // Toggle task completion
    toggleTaskComplete: authMiddleware.requireAuth(async (parent, { id }, { user }) => {
      try {
        const task = await Task.findOne({ _id: id, createdBy: user.id });
        
        if (!task) {
          throw new GraphQLError('Task not found', {
            extensions: { code: 'NOT_FOUND' }
          });
        }

        task.completed = !task.completed;
        await task.save();
        await task.populate('createdBy');

        return task;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError('Failed to toggle task completion', {
          extensions: { code: 'TASK_TOGGLE_FAILED' }
        });
      }
    }),

    // AI: Generate smart tasks
    generateSmartTasks: authMiddleware.requireAuth(async (parent, { prompt }, { user }) => {
      try {
        const aiTasks = await aiService.generateSmartTasks(prompt);
        
        // Create tasks in database
        const tasks = await Promise.all(
          aiTasks.map(async (taskData) => {
            const task = new Task({
              ...taskData,
              createdBy: user.id
            });
            await task.save();
            await task.populate('createdBy');
            return task;
          })
        );

        return tasks;
      } catch (error) {
        throw new GraphQLError('Failed to generate smart tasks', {
          extensions: { code: 'AI_TASK_GENERATION_FAILED' }
        });
      }
    }),

    // AI: Categorize task
    categorizeTask: authMiddleware.requireAuth(async (parent, { id }, { user }) => {
      try {
        const task = await Task.findOne({ _id: id, createdBy: user.id });
        
        if (!task) {
          throw new GraphQLError('Task not found', {
            extensions: { code: 'NOT_FOUND' }
          });
        }

        const category = await aiService.categorizeTask(task.title, task.description);
        task.category = category;
        await task.save();
        await task.populate('createdBy');

        return task;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError('Failed to categorize task', {
          extensions: { code: 'AI_CATEGORIZATION_FAILED' }
        });
      }
    })
  }
};

module.exports = resolvers;