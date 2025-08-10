import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Snackbar,
  Paper,
  Fab,
} from '@mui/material';
import {
  Add as AddIcon,
  Assignment as TaskIcon,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import {
  GET_TASKS_QUERY,
  CREATE_TASK_MUTATION,
  UPDATE_TASK_MUTATION,
  DELETE_TASK_MUTATION,
  TOGGLE_TASK_COMPLETE_MUTATION,
} from '../apollo/queries';

const TaskList = () => {
  const { user } = useAuth();
  const [openDialog, setOpenDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    priority: 'MEDIUM',
    category: '',
  });

  // Mock tasks for now (we'll connect to GraphQL later)
  const { data, loading, error, refetch } = useQuery(GET_TASKS_QUERY, {
    errorPolicy: 'all',
    fetchPolicy: 'cache-and-network',
  });

  const [createTaskMutation] = useMutation(CREATE_TASK_MUTATION, {
    refetchQueries: [{ query: GET_TASKS_QUERY }],
  });

  const [updateTaskMutation] = useMutation(UPDATE_TASK_MUTATION, {
    refetchQueries: [{ query: GET_TASKS_QUERY }],
  });

  const [deleteTaskMutation] = useMutation(DELETE_TASK_MUTATION, {
    refetchQueries: [{ query: GET_TASKS_QUERY }],
  });

  const [toggleTaskCompleteMutation] = useMutation(TOGGLE_TASK_COMPLETE_MUTATION, {
    refetchQueries: [{ query: GET_TASKS_QUERY }],
  });

  const tasks = data?.tasks || [];

  const handleOpenDialog = () => {
    setTaskForm({
      title: '',
      description: '',
      priority: 'MEDIUM',
      category: '',
    });
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleSubmitTask = async () => {
    if (!taskForm.title.trim()) {
      setSnackbar({ open: true, message: 'Task title is required!', severity: 'error' });
      return;
    }

    try {
      // Create task using GraphQL mutation
      await createTaskMutation({
        variables: {
          input: taskForm,
        },
      });

      setSnackbar({ open: true, message: 'Task created successfully!', severity: 'success' });
      handleCloseDialog();
    } catch (error) {
      setSnackbar({ open: true, message: error.message, severity: 'error' });
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTaskMutation({
          variables: { id: taskId },
        });
        setSnackbar({ open: true, message: 'Task deleted successfully!', severity: 'success' });
      } catch (error) {
        setSnackbar({ open: true, message: error.message, severity: 'error' });
      }
    }
  };

  const handleToggleComplete = async (taskId) => {
    try {
      await toggleTaskCompleteMutation({
        variables: { id: taskId },
      });
    } catch (error) {
      setSnackbar({ open: true, message: error.message, severity: 'error' });
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'URGENT': return 'error';
      case 'HIGH': return 'warning';
      case 'MEDIUM': return 'info';
      case 'LOW': return 'success';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography>Loading tasks...</Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Alert severity="error">
          Error loading tasks: {error.message}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
          My Tasks
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpenDialog}
          sx={{
            background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
            boxShadow: '0 3px 5px 2px rgba(255, 105, 135, .3)',
          }}
        >
          Add Task
        </Button>
      </Box>

      {/* Welcome Message */}
      <Paper sx={{ p: 3, mb: 3, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <Typography variant="h6" gutterBottom>
          🎉 Welcome to Tasks, {user?.username}!
        </Typography>
        <Typography variant="body1">
          This is a simplified version of the task manager. You can create and manage tasks here.
          The full GraphQL integration will be restored once we complete the Docker setup.
        </Typography>
      </Paper>

      {/* Task List */}
      {tasks.length > 0 ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {tasks.map((task) => (
            <Card
              key={task.id}
              sx={{
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: 4,
                },
                opacity: task.completed ? 0.7 : 1,
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      textDecoration: task.completed ? 'line-through' : 'none',
                      fontWeight: 600,
                      flexGrow: 1,
                    }}
                  >
                    {task.title}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      size="small"
                      variant={task.completed ? 'outlined' : 'contained'}
                      color={task.completed ? 'success' : 'primary'}
                      onClick={() => handleToggleComplete(task.id)}
                    >
                      {task.completed ? 'Completed' : 'Mark Complete'}
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      onClick={() => handleDeleteTask(task.id)}
                    >
                      Delete
                    </Button>
                  </Box>
                </Box>

                {task.description && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {task.description}
                  </Typography>
                )}

                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    size="small"
                    variant="outlined"
                    color={getPriorityColor(task.priority)}
                  >
                    {task.priority}
                  </Button>
                  {task.category && (
                    <Button size="small" variant="outlined">
                      {task.category}
                    </Button>
                  )}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      ) : (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <TaskIcon sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No tasks yet
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Create your first task to get started!
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenDialog}
          >
            Create Task
          </Button>
        </Paper>
      )}

      {/* Floating Action Button */}
      <Fab
        color="primary"
        aria-label="add"
        sx={{
          position: 'fixed',
          bottom: 16,
          right: 16,
          background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
        }}
        onClick={handleOpenDialog}
      >
        <AddIcon />
      </Fab>

      {/* Task Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>Create New Task</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <TextField
              fullWidth
              label="Task Title"
              value={taskForm.title}
              onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Description"
              value={taskForm.description}
              onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
              margin="normal"
              multiline
              rows={3}
            />
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Select
                  value={taskForm.priority}
                  onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
                  label="Priority"
                >
                  <MenuItem value="LOW">Low</MenuItem>
                  <MenuItem value="MEDIUM">Medium</MenuItem>
                  <MenuItem value="HIGH">High</MenuItem>
                  <MenuItem value="URGENT">Urgent</MenuItem>
                </Select>
              </FormControl>
              <TextField
                fullWidth
                label="Category"
                value={taskForm.category}
                onChange={(e) => setTaskForm({ ...taskForm, category: e.target.value })}
              />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button 
            onClick={handleSubmitTask} 
            variant="contained"
            disabled={!taskForm.title.trim()}
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default TaskList;