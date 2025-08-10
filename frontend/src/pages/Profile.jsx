import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Avatar,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Chip,
  LinearProgress,
  Alert,
  Snackbar,
  Fade,
  Grow,
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  DateRange as DateIcon,
  Assignment as TaskIcon,
  CheckCircle as CompletedIcon,
  TrendingUp as StatsIcon,
  Settings as SettingsIcon,
  Edit as EditIcon,
  Security as SecurityIcon,
  Notifications as NotificationIcon,
  Palette as ThemeIcon,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { GET_TASKS_QUERY } from '../apollo/queries';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Profile = () => {
  const { user } = useAuth();
  const [openSettingsDialog, setOpenSettingsDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const { data: tasksData, loading } = useQuery(GET_TASKS_QUERY);
  const tasks = tasksData?.tasks || [];

  // Calculate user statistics
  const stats = {
    totalTasks: tasks.length,
    completedTasks: tasks.filter(task => task.completed).length,
    pendingTasks: tasks.filter(task => !task.completed).length,
    urgentTasks: tasks.filter(task => task.priority === 'URGENT' && !task.completed).length,
    completionRate: tasks.length > 0 ? (tasks.filter(task => task.completed).length / tasks.length) * 100 : 0,
  };

  // Get task categories
  const categories = tasks.reduce((acc, task) => {
    const category = task.category || 'Uncategorized';
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});

  // Get recent activity (last 7 days)
  const recentTasks = tasks
    .filter(task => {
      const taskDate = new Date(task.createdAt);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return taskDate >= weekAgo;
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatJoinDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
    });
  };

  const getUserInitials = (user) => {
    if (!user) return '?';
    const firstInitial = user.username?.[0] || user.email?.[0] || '?';
    const secondInitial = user.username?.[1] || '';
    return (firstInitial + secondInitial).toUpperCase();
  };

  const getProductivityLevel = (completionRate) => {
    if (completionRate >= 80) return { level: 'Excellent', color: 'success' };
    if (completionRate >= 60) return { level: 'Good', color: 'info' };
    if (completionRate >= 40) return { level: 'Fair', color: 'warning' };
    return { level: 'Needs Improvement', color: 'error' };
  };

  const productivity = getProductivityLevel(stats.completionRate);

  if (loading) return <LoadingSpinner message="Loading your profile..." />;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Profile Header */}
      <Fade in timeout={600}>
        <Paper sx={{ p: 4, mb: 4, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={3} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
              <Avatar
                sx={{
                  width: 120,
                  height: 120,
                  fontSize: '2rem',
                  bgcolor: 'rgba(255, 255, 255, 0.2)',
                  border: '4px solid rgba(255, 255, 255, 0.3)',
                  mx: { xs: 'auto', md: 0 },
                }}
              >
                {getUserInitials(user)}
              </Avatar>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
                {user?.username}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <EmailIcon sx={{ mr: 1, fontSize: 20 }} />
                <Typography variant="body1">{user?.email}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <DateIcon sx={{ mr: 1, fontSize: 20 }} />
                <Typography variant="body1">
                  Member since {formatJoinDate(user?.createdAt)}
                </Typography>
              </Box>
              <Chip
                label={`${productivity.level} Productivity`}
                color={productivity.color}
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  fontWeight: 600,
                }}
              />
            </Grid>
            <Grid item xs={12} md={3} sx={{ textAlign: { xs: 'center', md: 'right' } }}>
              <Button
                variant="outlined"
                startIcon={<SettingsIcon />}
                onClick={() => setOpenSettingsDialog(true)}
                sx={{
                  color: 'white',
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                  '&:hover': {
                    borderColor: 'white',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                Settings
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Fade>

      <Grid container spacing={4}>
        {/* Statistics Cards */}
        <Grid item xs={12} md={8}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
            Task Statistics
          </Typography>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={6} md={3}>
              <Grow in timeout={800}>
                <Card sx={{ textAlign: 'center', height: '100%' }}>
                  <CardContent>
                    <TaskIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      {stats.totalTasks}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Tasks
                    </Typography>
                  </CardContent>
                </Card>
              </Grow>
            </Grid>
            <Grid item xs={6} md={3}>
              <Grow in timeout={1000}>
                <Card sx={{ textAlign: 'center', height: '100%' }}>
                  <CardContent>
                    <CompletedIcon sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      {stats.completedTasks}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Completed
                    </Typography>
                  </CardContent>
                </Card>
              </Grow>
            </Grid>
            <Grid item xs={6} md={3}>
              <Grow in timeout={1200}>
                <Card sx={{ textAlign: 'center', height: '100%' }}>
                  <CardContent>
                    <StatsIcon sx={{ fontSize: 40, color: 'info.main', mb: 1 }} />
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      {stats.pendingTasks}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Pending
                    </Typography>
                  </CardContent>
                </Card>
              </Grow>
            </Grid>
            <Grid item xs={6} md={3}>
              <Grow in timeout={1400}>
                <Card sx={{ textAlign: 'center', height: '100%' }}>
                  <CardContent>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: 'warning.main' }}>
                      {stats.urgentTasks}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Urgent
                    </Typography>
                  </CardContent>
                </Card>
              </Grow>
            </Grid>
          </Grid>

          {/* Completion Progress */}
          <Fade in timeout={1600}>
            <Paper sx={{ p: 3, mb: 4 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Completion Progress
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Overall Completion Rate
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {stats.completionRate.toFixed(1)}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={stats.completionRate}
                  sx={{
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: 'grey.200',
                    '& .MuiLinearProgress-bar': {
                      borderRadius: 5,
                      background: stats.completionRate >= 70 
                        ? 'linear-gradient(90deg, #4caf50 0%, #81c784 100%)'
                        : stats.completionRate >= 40
                        ? 'linear-gradient(90deg, #ff9800 0%, #ffb74d 100%)'
                        : 'linear-gradient(90deg, #f44336 0%, #ef5350 100%)',
                    },
                  }}
                />
              </Box>
              <Typography variant="body2" color="text.secondary">
                You've completed {stats.completedTasks} out of {stats.totalTasks} tasks. 
                {stats.completionRate >= 70 && ' Great job! Keep up the excellent work!'}
                {stats.completionRate >= 40 && stats.completionRate < 70 && ' You\'re doing well, try to stay focused!'}
                {stats.completionRate < 40 && ' Consider breaking down your tasks into smaller steps.'}
              </Typography>
            </Paper>
          </Fade>

          {/* Recent Activity */}
          <Fade in timeout={1800}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Recent Activity (Last 7 Days)
              </Typography>
              {recentTasks.length > 0 ? (
                <List>
                  {recentTasks.slice(0, 5).map((task, index) => (
                    <React.Fragment key={task.id}>
                      <ListItem>
                        <ListItemIcon>
                          {task.completed ? (
                            <CompletedIcon color="success" />
                          ) : (
                            <TaskIcon color="primary" />
                          )}
                        </ListItemIcon>
                        <ListItemText
                          primary={task.title}
                          secondary={`${task.completed ? 'Completed' : 'Created'} on ${formatDate(task.createdAt)}`}
                        />
                        <Chip
                          label={task.priority}
                          size="small"
                          color={
                            task.priority === 'URGENT' ? 'error' :
                            task.priority === 'HIGH' ? 'warning' :
                            task.priority === 'MEDIUM' ? 'info' : 'success'
                          }
                          variant="outlined"
                        />
                      </ListItem>
                      {index < Math.min(recentTasks.length - 1, 4) && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                  No recent activity in the last 7 days
                </Typography>
              )}
            </Paper>
          </Fade>
        </Grid>

        {/* Categories and Quick Info */}
        <Grid item xs={12} md={4}>
          {/* Task Categories */}
          <Fade in timeout={2000}>
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Task Categories
              </Typography>
              {Object.keys(categories).length > 0 ? (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {Object.entries(categories)
                    .sort(([, a], [, b]) => b - a)
                    .map(([category, count]) => (
                      <Box
                        key={category}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          p: 2,
                          backgroundColor: 'grey.50',
                          borderRadius: 2,
                        }}
                      >
                        <Typography variant="body2">{category}</Typography>
                        <Chip
                          label={count}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      </Box>
                    ))}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                  No categories yet
                </Typography>
              )}
            </Paper>
          </Fade>

          {/* Account Info */}
          <Fade in timeout={2200}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Account Information
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemIcon>
                    <PersonIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Username"
                    secondary={user?.username}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <EmailIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Email"
                    secondary={user?.email}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <DateIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Member Since"
                    secondary={formatDate(user?.createdAt)}
                  />
                </ListItem>
              </List>
            </Paper>
          </Fade>
        </Grid>
      </Grid>

      {/* Settings Dialog */}
      <Dialog open={openSettingsDialog} onClose={() => setOpenSettingsDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Account Settings</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <List>
              <ListItem button>
                <ListItemIcon>
                  <EditIcon />
                </ListItemIcon>
                <ListItemText
                  primary="Edit Profile"
                  secondary="Update your username and personal information"
                />
              </ListItem>
              <ListItem button>
                <ListItemIcon>
                  <SecurityIcon />
                </ListItemIcon>
                <ListItemText
                  primary="Change Password"
                  secondary="Update your account password"
                />
              </ListItem>
              <ListItem button>
                <ListItemIcon>
                  <NotificationIcon />
                </ListItemIcon>
                <ListItemText
                  primary="Notifications"
                  secondary="Manage your notification preferences"
                />
              </ListItem>
              <ListItem button>
                <ListItemIcon>
                  <ThemeIcon />
                </ListItemIcon>
                <ListItemText
                  primary="Appearance"
                  secondary="Customize theme and display options"
                />
              </ListItem>
            </List>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenSettingsDialog(false)}>Close</Button>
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

export default Profile;