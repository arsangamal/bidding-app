#!/bin/bash
set -e

echo "Starting Minikube..."
minikube start --driver=docker
minikube addons enable ingress

echo "Applying Kubernetes service YAMLs..."
kubectl apply -f ./k8s/

echo "Waiting for database to be ready..."
kubectl wait --for=condition=available deployment/postgres -n default --timeout=60s

echo "Restarting Django to run migrations..."
kubectl rollout restart deployment/bidding-django -n default
kubectl wait --for=condition=available deployment/bidding-django -n default --timeout=60s

MINIKUBE_IP=$(minikube ip)
echo "System is up!"
echo "Frontend: http://bidding.local/"
echo "API: http://bidding.local/api/bid/"
echo "WebSocket: ws://bidding.local/ws/bids/"
echo "PgAdmin (NodePort 30500): http://$MINIKUBE_IP:30500"
