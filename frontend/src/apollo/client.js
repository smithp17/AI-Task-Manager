import { ApolloClient, InMemoryCache, createHttpLink, from } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';

// HTTP link to GraphQL endpoint
const httpLink = createHttpLink({
  uri: import.meta.env.VITE_GRAPHQL_URL || 'http://localhost:4000/graphql',
  credentials: 'include',
});

// Auth link to add JWT token to requests
const authLink = setContext((_, { headers }) => {
  // Get authentication token from localStorage
  const token = localStorage.getItem('authToken');
  
  console.log('Auth token from localStorage:', token); // Debug log
  
  // Only add authorization header if we have a valid token
  if (token && token !== 'null' && token !== 'undefined') {
    return {
      headers: {
        ...headers,
        authorization: `Bearer ${token}`,
      }
    };
  }
  
  return {
    headers: {
      ...headers,
    }
  };
});

// Error link to handle GraphQL and network errors
const errorLink = onError(({ graphQLErrors, networkError, operation, forward }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path, extensions }) => {
      console.error(
        `GraphQL error: Message: ${message}, Location: ${locations}, Path: ${path}`
      );
      
      // Handle authentication errors
      if (extensions?.code === 'UNAUTHENTICATED') {
        // Clear invalid token and redirect to login
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    });
  }

  if (networkError) {
    console.error(`Network error: ${networkError}`);
    
    // Handle network errors (server down, etc.)
    if (networkError.statusCode === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
  }
});

// Cache configuration
const cache = new InMemoryCache({
  typePolicies: {
    Task: {
      fields: {
        // Cache tasks by user
        tasks: {
          merge(existing = [], incoming) {
            return incoming;
          },
        },
      },
    },
    User: {
      fields: {
        // Cache user data
        me: {
          merge(existing, incoming) {
            return incoming;
          },
        },
      },
    },
  },
});

// Create Apollo Client
const client = new ApolloClient({
  link: from([errorLink, authLink, httpLink]),
  cache,
  connectToDevTools: import.meta.env.MODE === 'development',
  defaultOptions: {
    watchQuery: {
      errorPolicy: 'all',
    },
    query: {
      errorPolicy: 'all',
    },
    mutate: {
      errorPolicy: 'all',
    },
  },
});

export default client;