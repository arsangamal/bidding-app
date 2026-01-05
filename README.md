# Bidding App
A scalable real-time bidding system for a single pre-configured product.  
Designed to run locally on Kubernetes using Minikube and containerized services.

## screenshot
![Bidding demo](./art/screenshot.png)


## Architecture Overview

- **Backend:** Django + Channels (WebSockets for real-time bid updates)
- **Database:** PostgreSQL (persistent storage, survives restarts)
- **Cache / Message Layer:** Redis (Channel layer + bid broadcast sync across replicas)
- **Frontend:** Next.js (auto-reconnect WebSocket client)
- **Ingress:** NGINX Ingress (routes traffic to frontend/API)

## Local Setup

### Start the project

```bash
./start.sh
```

This will initialize Minikube, deploy all workloads, ensure the database exists, run migrations, and expose the app.

Stop the project

```bash
./stop.sh
```

This will scale all workloads to 0 replicas and stop Minikube while preserving all services, configs, and persistent volumes.

Accessing the Application
After startup, the app will be available at:

```
Frontend: http://bidding.local/

API: http://bidding.local/api/bid/

WebSocket: ws://bidding.local/ws/bids/
```

> **If bidding.local is not resolving, add it to /etc/hosts using the Minikube IP.**

## Assumptions Made

A k8s/ directory already exists containing deployment/service/ingress YAML files

All deployments are created in the default namespace

PostgreSQL deployment is named postgres

Redis service is reachable inside the cluster as redis:6379

Django deployment runs migrations automatically when its container starts

The database name required by Django is bidding

start.sh and stop.sh are already executable scripts in project root

The app is for local development, not production bootstrap

Development Workflow
Typical usage cycle:

```bash
git clone <repo>
cd <repo>
./start.sh # start environment
```

## AFter finishing ..

```bash
./stop.sh # stop workloads
```

## Notes

Nothing is deleted when stopping — persistent data and configurations remain intact

WebSocket disconnections during pod restarts are expected and handled by the frontend client

Database creation and migration execution are part of the bootstrap process

pgadmin credentials are `admin@local.dev` and `SuperSecret`

---
Built by Arsan Gamal
