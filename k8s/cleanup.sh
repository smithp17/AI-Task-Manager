#!/bin/bash

# MERN AI App - Kubernetes Cleanup Script
echo "🧹 Cleaning up MERN AI App from Kubernetes..."

# Check if kubectl is installed
if ! command -v kubectl &> /dev/null; then
    echo "❌ kubectl is not installed."
    exit 1
fi

# Check if namespace exists
if kubectl get namespace mern-ai-app &> /dev/null; then
    echo "🗑️  Deleting MERN AI App namespace and all resources..."
    kubectl delete namespace mern-ai-app
    
    echo "⏳ Waiting for cleanup to complete..."
    kubectl wait --for=delete namespace/mern-ai-app --timeout=60s
    
    echo "✅ Cleanup completed!"
else
    echo "ℹ️  MERN AI App is not deployed (namespace not found)"
fi

echo ""
echo "🚀 You can now redeploy with: ./deploy.sh"