#!/bin/bash
set -e

echo "Building docker images..."
docker build -t bidding-frontend:latest ./frontend
docker build -t bidding-django:latest ./backend

echo "Starting Minikube..."
minikube start --driver=docker
minikube addons enable ingress

eval $(minikube docker-env)

echo "Applying Kubernetes service YAMLs..."
# kubectl apply -f ./k8s/
kubectl apply -f k8s/ingress.yaml
kubectl apply -f k8s/postgres.yaml
kubectl apply -f k8s/pgadmin.yaml
kubectl apply -f k8s/redis.yaml
kubectl apply -f k8s/next.yaml
kubectl apply -f k8s/django.yaml

echo "Waiting for database to be ready..."
kubectl wait --for=condition=ready pod -l app=postgres --timeout=120s

echo "Running database migrations..."
kubectl delete job bidding-migrate --ignore-not-found
kubectl apply -f ./k8s/migrate-job.yaml
kubectl wait --for=condition=complete job/bidding-migrate -n default --timeout=120s

echo "Restarting Django to run migrations..."
kubectl rollout restart deployment/bidding-django -n default
kubectl wait --for=condition=available deployment/bidding-django -n default --timeout=300s

MINIKUBE_IP=$(minikube ip)
echo "System is up!"
echo "Frontend: http://bidding.local/"
echo "API: http://bidding.local/api/bid/"
echo "WebSocket: ws://bidding.local/ws/bids/"
echo "PgAdmin (NodePort 30500): http://$MINIKUBE_IP:30500"
