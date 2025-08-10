import React, { useState } from 'react';
import { useLazyQuery, useMutation } from '@apollo/client';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  TextField,
  CircularProgress,
  Alert,
  Paper,
} from '@mui/material';
import {
  SmartToy as AIIcon,
  Send as SendIcon,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import {
  GET_TASK_SUGGESTIONS_QUERY,
  GENERATE_SMART_TASKS_MUTATION,
} from '../apollo/queries';

const AIAssistant = () => {
  const { user } = useAuth();
  const [inputText, setInputText] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const [getTaskSuggestions] = useLazyQuery(GET_TASK_SUGGESTIONS_QUERY, {
    onCompleted: (data) => {
      setResponse(`AI Suggestion: ${data.getTaskSuggestions.suggestion}\n\nRecommended tasks:\n${data.getTaskSuggestions.tasks.join('\n')}`);
      setIsLoading(false);
    },
    onError: (error) => {
      setError(error.message);
      setIsLoading(false);
    },
  });

  const [generateSmartTasks] = useMutation(GENERATE_SMART_TASKS_MUTATION, {
    onCompleted: (data) => {
      setResponse(`Successfully generated ${data.generateSmartTasks.length} tasks:\n${data.generateSmartTasks.map(t => `• ${t.title}`).join('\n')}`);
      setIsLoading(false);
    },
    onError: (error) => {
      setError(error.message);
      setIsLoading(false);
    },
  });

  const handleGetSuggestions = async () => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    setError('');
    setResponse('');
    
    try {
      await getTaskSuggestions({
        variables: { description: inputText },
      });
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  const handleGenerateTasks = async () => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    setError('');
    setResponse('');
    
    try {
      await generateSmartTasks({
        variables: { prompt: inputText },
      });
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <AIIcon sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          AI Assistant
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Hello, {user?.username}! Let OpenAI help you manage your tasks.
        </Typography>
      </Box>

      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" gutterBottom>
          Ask the AI Assistant
        </Typography>
        
        <TextField
          fullWidth
          multiline
          rows={4}
          placeholder="Describe what you want to accomplish..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          variant="outlined"
          sx={{ mb: 2 }}
          disabled={isLoading}
        />
        
        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          <Button
            variant="contained"
            startIcon={isLoading ? <CircularProgress size={20} /> : <SendIcon />}
            onClick={handleGetSuggestions}
            disabled={isLoading || !inputText.trim()}
          >
            Get AI Suggestions
          </Button>
          
          <Button
            variant="outlined"
            startIcon={isLoading ? <CircularProgress size={20} /> : <SendIcon />}
            onClick={handleGenerateTasks}
            disabled={isLoading || !inputText.trim()}
          >
            Generate Tasks
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {response && (
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                🤖 AI Response:
              </Typography>
              <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
                {response}
              </Typography>
            </CardContent>
          </Card>
        )}

        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" gutterBottom>
            Try these examples:
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button 
              variant="outlined" 
              size="small"
              onClick={() => setInputText('Plan a vacation to Japan')}
            >
              Plan a vacation
            </Button>
            <Button 
              variant="outlined" 
              size="small"
              onClick={() => setInputText('Organize my home office')}
            >
              Organize office
            </Button>
            <Button 
              variant="outlined" 
              size="small"
              onClick={() => setInputText('Learn Python programming')}
            >
              Learn programming
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default AIAssistant;