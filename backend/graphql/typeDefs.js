const { gql } = require('graphql-tag');

const typeDefs = gql`
  type User {
    id: ID!
    username: String!
    email: String!
    createdAt: String!
  }

  type Task {
    id: ID!
    title: String!
    description: String
    completed: Boolean!
    priority: Priority!
    category: String
    dueDate: String
    createdBy: User!
    createdAt: String!
    updatedAt: String!
  }

  type AIResponse {
    suggestion: String!
    confidence: Float!
    tasks: [String!]
  }

  enum Priority {
    LOW
    MEDIUM
    HIGH
    URGENT
  }

  input TaskInput {
    title: String!
    description: String
    priority: Priority = MEDIUM
    category: String
    dueDate: String
  }

  input TaskUpdateInput {
    title: String
    description: String
    completed: Boolean
    priority: Priority
    category: String
    dueDate: String
  }

  input RegisterInput {
    username: String!
    email: String!
    password: String!
  }

  input LoginInput {
    email: String!
    password: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Query {
    # User queries
    me: User
    
    # Task queries
    tasks: [Task!]!
    task(id: ID!): Task
    tasksByCategory(category: String!): [Task!]!
    tasksByPriority(priority: Priority!): [Task!]!
    
    # AI queries
    getTaskSuggestions(description: String!): AIResponse!
    optimizeTaskList(tasks: [String!]!): AIResponse!
  }

  type Mutation {
    # Auth mutations
    register(input: RegisterInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!
    
    # Task mutations
    createTask(input: TaskInput!): Task!
    updateTask(id: ID!, input: TaskUpdateInput!): Task!
    deleteTask(id: ID!): Boolean!
    toggleTaskComplete(id: ID!): Task!
    
    # AI mutations
    generateSmartTasks(prompt: String!): [Task!]!
    categorizeTask(id: ID!): Task!
  }

  type Subscription {
    taskAdded: Task!
    taskUpdated: Task!
    taskDeleted: ID!
  }
`;

module.exports = typeDefs;