# 🛒 E-Commerce Microservices — DevOps Portfolio Project

A production-style microservices application demonstrating Docker, Kubernetes, and Jenkins CI/CD.

## Quick Start

```bash
docker-compose up --build
```

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/products | List all products |
| GET | /api/products/:id | Get single product |
| GET | /api/orders | List all orders |
| POST | /api/orders | Create an order |
| PATCH | /api/orders/:id/status | Update order status |