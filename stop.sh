#!/bin/bash
set -e

echo "🛑 Scaling down workloads (keeping services/configs)..."

kubectl scale deployment postgres -n default --replicas=0 || true
kubectl scale deployment pgadmin -n default --replicas=0 || true
kubectl scale deployment redis -n default --replicas=0 || true
kubectl scale deployment bidding-django -n default --replicas=0 || true
kubectl scale deployment bidding-next -n default --replicas=0 || true

echo "✅ All workloads stopped. Services and configs are preserved."

echo "🧊 Stopping Minikube cluster..."
minikube stop
