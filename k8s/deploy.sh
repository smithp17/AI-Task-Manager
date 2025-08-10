#!/bin/bash

# MERN AI App - Kubernetes Deployment Script
echo "🚀 Deploying MERN AI App to Kubernetes..."

# Check if kubectl is installed
if ! command -v kubectl &> /dev/null; then
    echo "❌ kubectl is not installed. Please install kubectl first."
    exit 1
fi

# Check if Kubernetes cluster is running
if ! kubectl cluster-info &> /dev/null; then
    echo "❌ Kubernetes cluster is not running. Please start your cluster first."
    echo "   For Docker Desktop: Enable Kubernetes in Docker Desktop settings"
    echo "   For Minikube: Run 'minikube start'"
    exit 1
fi

echo "✅ Kubernetes cluster is running"

# Apply namespace and configurations
echo "📦 Creating namespace and configurations..."
kubectl apply -f namespace.yaml

# Wait a moment for namespace to be created
sleep 2

# Apply Redis deployment first (as it's a dependency)
echo "🔴 Deploying Redis..."
kubectl apply -f redis-deployment.yaml

# Wait for Redis to be ready
echo "⏳ Waiting for Redis to be ready..."
kubectl wait --for=condition=available --timeout=300s deployment/redis-deployment -n mern-ai-app

# Apply backend deployment
echo "🟢 Deploying Backend..."
kubectl apply -f backend-deployment.yaml

# Wait for backend to be ready
echo "⏳ Waiting for Backend to be ready..."
kubectl wait --for=condition=available --timeout=300s deployment/backend-deployment -n mern-ai-app

# Apply frontend deployment
echo "🔵 Deploying Frontend..."
kubectl apply -f frontend-deployment.yaml

# Wait for frontend to be ready
echo "⏳ Waiting for Frontend to be ready..."
kubectl wait --for=condition=available --timeout=300s deployment/frontend-deployment -n mern-ai-app

# Display deployment status
echo ""
echo "🎉 Deployment completed!"
echo ""
echo "📊 Deployment Status:"
kubectl get deployments -n mern-ai-app

echo ""
echo "🌐 Services:"
kubectl get services -n mern-ai-app

echo ""
echo "🚀 Pods:"
kubectl get pods -n mern-ai-app

echo ""
echo "📝 To access your application:"
echo "   Frontend: kubectl port-forward service/frontend-service 3000:3000 -n mern-ai-app"
echo "   Backend:  kubectl port-forward service/backend-service 4000:4000 -n mern-ai-app"
echo ""
echo "   Then visit: http://localhost:3000"
echo ""
echo "📋 Useful commands:"
echo "   View logs: kubectl logs -f deployment/backend-deployment -n mern-ai-app"
echo "   Scale app: kubectl scale deployment/frontend-deployment --replicas=3 -n mern-ai-app"
echo "   Delete app: kubectl delete namespace mern-ai-app"
echo ""
echo "✨ Your MERN AI App is now running on Kubernetes!"