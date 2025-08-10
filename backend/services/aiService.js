const OpenAI = require('openai');

class AIService {
  constructor() {
    // Initialize OpenAI client
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || 'your-openai-api-key-here'
    });

    // Task categories for classification
    this.categories = [
      'Work', 'Personal', 'Health', 'Learning', 'Finance', 
      'Home', 'Social', 'Travel', 'Shopping', 'Fitness'
    ];
  }

  // Generate task suggestions based on description
  async generateTaskSuggestions(description) {
    try {
      const prompt = `
        Based on this description: "${description}"
        
        Generate helpful task management suggestions. Provide:
        1. A main suggestion for organizing this task
        2. A confidence score (0.0 to 1.0)
        3. 3-5 related subtasks or action items
        
        Format your response as JSON:
        {
          "suggestion": "Main organizing suggestion",
          "confidence": 0.85,
          "tasks": ["subtask 1", "subtask 2", "subtask 3"]
        }
      `;

      const completion = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a helpful task management assistant. Always respond with valid JSON."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      });

      const response = completion.choices[0].message.content;
      return JSON.parse(response);
    } catch (error) {
      console.error('AI Service Error (generateTaskSuggestions):', error);
      
      // Fallback response if AI fails
      return {
        suggestion: "Break this down into smaller, actionable steps and prioritize by importance.",
        confidence: 0.5,
        tasks: [
          "Define the main objective",
          "List required resources",
          "Set a realistic deadline",
          "Create action steps"
        ]
      };
    }
  }

  // Optimize task list order and priority
  async optimizeTaskList(tasks) {
    try {
      const prompt = `
        Here are my current tasks: ${JSON.stringify(tasks)}
        
        Please optimize this task list by:
        1. Suggesting the best order to complete them
        2. Identifying which tasks could be combined or eliminated
        3. Providing a productivity tip
        
        Format your response as JSON:
        {
          "suggestion": "Main optimization advice",
          "confidence": 0.9,
          "tasks": ["reordered task list with any modifications"]
        }
      `;

      const completion = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a productivity expert. Help optimize task lists for maximum efficiency. Always respond with valid JSON."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 600,
        temperature: 0.6
      });

      const response = completion.choices[0].message.content;
      return JSON.parse(response);
    } catch (error) {
      console.error('AI Service Error (optimizeTaskList):', error);
      
      // Fallback response
      return {
        suggestion: "Consider grouping similar tasks together and tackling high-priority items first.",
        confidence: 0.5,
        tasks: tasks // Return original list if AI fails
      };
    }
  }

  // Generate smart tasks from a natural language prompt
  async generateSmartTasks(prompt) {
    try {
      const systemPrompt = `
        You are a smart task generator. Convert natural language descriptions into structured tasks.
        
        For the user's request, create 3-5 actionable tasks with these properties:
        - title: Short, clear task title (max 50 characters)
        - description: Brief description (max 200 characters)
        - priority: One of: LOW, MEDIUM, HIGH, URGENT
        - category: One of: ${this.categories.join(', ')}
        
        Format as JSON array:
        [
          {
            "title": "Task title",
            "description": "Task description",
            "priority": "MEDIUM",
            "category": "Work"
          }
        ]
      `;

      const completion = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          {
            role: "user",
            content: `Generate tasks for: ${prompt}`
          }
        ],
        max_tokens: 800,
        temperature: 0.7
      });

      const response = completion.choices[0].message.content;
      return JSON.parse(response);
    } catch (error) {
      console.error('AI Service Error (generateSmartTasks):', error);
      
      // Fallback tasks
      return [
        {
          title: "Plan the project",
          description: "Break down the main goal into actionable steps",
          priority: "HIGH",
          category: "Work"
        },
        {
          title: "Research requirements",
          description: "Gather necessary information and resources",
          priority: "MEDIUM",
          category: "Work"
        }
      ];
    }
  }

  // Categorize a single task
  async categorizeTask(title, description = '') {
    try {
      const prompt = `
        Categorize this task:
        Title: "${title}"
        Description: "${description}"
        
        Choose the most appropriate category from: ${this.categories.join(', ')}
        
        Respond with just the category name, nothing else.
      `;

      const completion = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a task categorization assistant. Respond with only the category name."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 50,
        temperature: 0.3
      });

      const category = completion.choices[0].message.content.trim();
      
      // Validate that the response is one of our categories
      if (this.categories.includes(category)) {
        return category;
      } else {
        return 'Personal'; // Default fallback
      }
    } catch (error) {
      console.error('AI Service Error (categorizeTask):', error);
      return 'Personal'; // Fallback category
    }
  }

  // Get productivity insights
  async getProductivityInsights(tasks) {
    try {
      const completedTasks = tasks.filter(task => task.completed);
      const pendingTasks = tasks.filter(task => !task.completed);
      
      const prompt = `
        Analyze these productivity metrics:
        - Total tasks: ${tasks.length}
        - Completed: ${completedTasks.length}
        - Pending: ${pendingTasks.length}
        - Categories: ${[...new Set(tasks.map(t => t.category))].join(', ')}
        
        Provide insights and suggestions for improvement in under 100 words.
      `;

      const completion = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a productivity coach. Provide helpful, actionable insights."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 200,
        temperature: 0.6
      });

      return completion.choices[0].message.content.trim();
    } catch (error) {
      console.error('AI Service Error (getProductivityInsights):', error);
      return "Focus on completing one task at a time and celebrate small wins to maintain momentum.";
    }
  }
}

module.exports = new AIService();