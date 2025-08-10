import { gql } from '@apollo/client';

// ========== AUTH OPERATIONS ==========

export const LOGIN_MUTATION = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      user {
        id
        username
        email
        createdAt
      }
    }
  }
`;

export const REGISTER_MUTATION = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      token
      user {
        id
        username
        email
        createdAt
      }
    }
  }
`;

export const GET_ME_QUERY = gql`
  query GetMe {
    me {
      id
      username
      email
      createdAt
    }
  }
`;

// ========== TASK OPERATIONS ==========

export const GET_TASKS_QUERY = gql`
  query GetTasks {
    tasks {
      id
      title
      description
      completed
      priority
      category
      dueDate
      createdAt
      updatedAt
      createdBy {
        id
        username
      }
    }
  }
`;

export const GET_TASK_QUERY = gql`
  query GetTask($id: ID!) {
    task(id: $id) {
      id
      title
      description
      completed
      priority
      category
      dueDate
      createdAt
      updatedAt
      createdBy {
        id
        username
      }
    }
  }
`;

export const GET_TASKS_BY_CATEGORY_QUERY = gql`
  query GetTasksByCategory($category: String!) {
    tasksByCategory(category: $category) {
      id
      title
      description
      completed
      priority
      category
      dueDate
      createdAt
      updatedAt
      createdBy {
        id
        username
      }
    }
  }
`;

export const GET_TASKS_BY_PRIORITY_QUERY = gql`
  query GetTasksByPriority($priority: Priority!) {
    tasksByPriority(priority: $priority) {
      id
      title
      description
      completed
      priority
      category
      dueDate
      createdAt
      updatedAt
      createdBy {
        id
        username
      }
    }
  }
`;

export const CREATE_TASK_MUTATION = gql`
  mutation CreateTask($input: TaskInput!) {
    createTask(input: $input) {
      id
      title
      description
      completed
      priority
      category
      dueDate
      createdAt
      updatedAt
      createdBy {
        id
        username
      }
    }
  }
`;

export const UPDATE_TASK_MUTATION = gql`
  mutation UpdateTask($id: ID!, $input: TaskUpdateInput!) {
    updateTask(id: $id, input: $input) {
      id
      title
      description
      completed
      priority
      category
      dueDate
      createdAt
      updatedAt
      createdBy {
        id
        username
      }
    }
  }
`;

export const DELETE_TASK_MUTATION = gql`
  mutation DeleteTask($id: ID!) {
    deleteTask(id: $id)
  }
`;

export const TOGGLE_TASK_COMPLETE_MUTATION = gql`
  mutation ToggleTaskComplete($id: ID!) {
    toggleTaskComplete(id: $id) {
      id
      title
      description
      completed
      priority
      category
      dueDate
      createdAt
      updatedAt
      createdBy {
        id
        username
      }
    }
  }
`;

// ========== AI OPERATIONS ==========

export const GET_TASK_SUGGESTIONS_QUERY = gql`
  query GetTaskSuggestions($description: String!) {
    getTaskSuggestions(description: $description) {
      suggestion
      confidence
      tasks
    }
  }
`;

export const OPTIMIZE_TASK_LIST_QUERY = gql`
  query OptimizeTaskList($tasks: [String!]!) {
    optimizeTaskList(tasks: $tasks) {
      suggestion
      confidence
      tasks
    }
  }
`;

export const GENERATE_SMART_TASKS_MUTATION = gql`
  mutation GenerateSmartTasks($prompt: String!) {
    generateSmartTasks(prompt: $prompt) {
      id
      title
      description
      completed
      priority
      category
      dueDate
      createdAt
      updatedAt
      createdBy {
        id
        username
      }
    }
  }
`;

export const CATEGORIZE_TASK_MUTATION = gql`
  mutation CategorizeTask($id: ID!) {
    categorizeTask(id: $id) {
      id
      title
      description
      completed
      priority
      category
      dueDate
      createdAt
      updatedAt
      createdBy {
        id
        username
      }
    }
  }
`;

// ========== FRAGMENTS FOR REUSABILITY ==========

export const TASK_FRAGMENT = gql`
  fragment TaskFragment on Task {
    id
    title
    description
    completed
    priority
    category
    dueDate
    createdAt
    updatedAt
    createdBy {
      id
      username
    }
  }
`;

export const USER_FRAGMENT = gql`
  fragment UserFragment on User {
    id
    username
    email
    createdAt
  }
`;

export const AI_RESPONSE_FRAGMENT = gql`
  fragment AIResponseFragment on AIResponse {
    suggestion
    confidence
    tasks
  }
`;