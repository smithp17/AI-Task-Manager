# MERN AI Task Manager

A full-stack task management application built with the MERN stack, featuring AI-powered task suggestions and recommendations using OpenAI's GPT models.

## 🌟 Features

- **Authentication**: JWT-based user registration and login
- **Task Management**: Create, edit, delete, and organize tasks
- **AI Integration**: OpenAI-powered task suggestions and smart task generation
- **Modern UI**: Material-UI components with responsive design
- **GraphQL API**: Type-safe API with Apollo Server
- **Cloud Database**: MongoDB Atlas integration
- **Containerized**: Docker and Kubernetes support
- **Production Ready**: Deployed on Railway and Vercel

## 🛠️ Tech Stack

### Frontend
- React 18 with Vite
- Material-UI (MUI)
- Apollo Client (GraphQL)
- React Router
- JWT Authentication

### Backend
- Node.js with Express
- Apollo Server (GraphQL)
- MongoDB with Mongoose
- JWT Authentication
- OpenAI API Integration

### DevOps
- Docker & Docker Compose
- Kubernetes
- Railway (Backend Deployment)
- Vercel (Frontend Deployment)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- OpenAI API key

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/your-username/mern-ai-task-manager.git
cd mern-ai-task-manager
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and OpenAI API key
npm run dev
```

3. **Frontend Setup**
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with your backend URL
npm run dev
```

### Docker Deployment

1. **Build and run with Docker Compose**
```bash
docker-compose --env-file .env.production up -d
```

2. **Access the application**
- Frontend: http://localhost:3000
- Backend: http://localhost:4000
- GraphQL Playground: http://localhost:4000/graphql

### Kubernetes Deployment

1. **Deploy to Kubernetes**
```bash
cd k8s
./deploy.sh
```

2. **Access via port-forwarding**
```bash
kubectl port-forward service/frontend-service 3000:3000 -n mern-ai-app
```

## 📝 Environment Variables

### Backend (.env)
```bash
NODE_ENV=development
PORT=4000
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your-jwt-secret
OPENAI_API_KEY=your-openai-api-key
CLIENT_URL=http://localhost:5173
```

### Frontend (.env)
```bash
VITE_GRAPHQL_URL=http://localhost:4000/graphql
VITE_API_URL=http://localhost:4000
VITE_APP_TITLE=AI Task Manager
```

## 🔧 API Endpoints

### GraphQL Queries
- `me`: Get current user
- `tasks`: Get user's tasks
- `getTaskSuggestions`: AI-powered task suggestions

### GraphQL Mutations
- `register`: User registration
- `login`: User login
- `createTask`: Create new task
- `generateSmartTasks`: AI-generated tasks

## 🤖 AI Features

- **Task Suggestions**: Get AI recommendations for organizing tasks
- **Smart Task Generation**: Create tasks from natural language descriptions
- **Task Optimization**: AI-powered task prioritization and scheduling

## 📁 Project Structure

```
mern-ai-task-manager/
├── backend/
│   ├── graphql/
│   ├── models/
│   ├── middleware/
│   ├── services/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── apollo/
│   └── vite.config.js
├── k8s/
│   ├── namespace.yaml
│   ├── backend-deployment.yaml
│   └── frontend-deployment.yaml
├── docker-compose.yml
└── README.md
```

## 🚀 Deployment

### Railway (Backend)
1. Connect GitHub repository
2. Set environment variables
3. Deploy automatically

### Vercel (Frontend)
1. Connect GitHub repository
2. Set build commands and environment variables
3. Deploy automatically

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Links

- [Live Demo](https://your-app-url.vercel.app)
- [API Documentation](https://your-backend-url.railway.app/graphql)
- [GitHub Repository](https://github.com/your-username/mern-ai-task-manager)

## 👨‍💻 Developer

Built with ❤️ by [Smit Patne]