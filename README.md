# Real-Time File Processing Platform

A real-time file processing platform built with **NestJS** and **Ruby**, designed around GraphQL APIs, gRPC service communication, asynchronous processing, real-time progress tracking, and production-grade observability.

## Architecture

```text
Client
  |
  v
NestJS API (GraphQL)
  |
  | gRPC              | TypeORM
  v                   v
Ruby Processor    PostgreSQL
```

Both services share a single PostgreSQL `jobs` table. NestJS creates jobs; Ruby updates status/progress/results.

## Tech Stack

* **NestJS** + **TypeScript**: API and business logic
* **GraphQL** (Apollo): Client-facing API
* **Ruby**: File processing service
* **gRPC** + **Protobuf**: Inter-service communication
* **PostgreSQL** + **TypeORM**: Shared data layer
* **Observability** (`@nestjs/observe`): Monitoring and tracing

## Features

* GraphQL API for file processing jobs
* Microservice-based architecture
* gRPC communication between NestJS and Ruby
* Asynchronous file processing via background worker queue
* Real-time job progress tracking (10% → 50% → 100%)
* Error handling and processing status management
* Production-grade observability

## Project Structure

```text
api/
├── proto/
│   └── file_processor.proto    # Shared gRPC contract
├── src/
│   ├── jobs/                   # GraphQL resolvers, service, entity
│   ├── gprc/                   # gRPC client module
│   └── app.module.ts
└── ruby/
    ├── proto/
    │   └── file_processor.proto
    ├── lib/
    │   ├── file_processor_server.rb   # gRPC service impl
    │   ├── worker.rb                  # Background job queue
    │   ├── processor.rb               # File processing logic
    │   ├── job_repository.rb          # DB access layer
    │   └── db.rb                      # PostgreSQL connection
    └── server.rb                       # Entry point
```

## Prerequisites

* Node.js 20+
* Ruby 3.2+
* PostgreSQL
* `pnpm`
* `bundler`

## Getting Started

### 1. Environment Variables

Create `.env` in the project root:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=file_processor

RUBY_GRPC_URL=localhost:50051

OBSERVE_APP_KEY=your_key
OBSERVE_APP_SECRET=your_secret
```

Create `ruby/.env` with the same DB vars plus:

```env
GRPC_PORT=50051
```

### 2. PostgreSQL

Create the database:

```sql
CREATE DATABASE file_processor;
```

The `jobs` table is auto-created by TypeORM on startup.

### 3. Ruby gRPC Service

```bash
cd ruby
bundle install
bundle exec ruby -Ilib server.rb
```

Runs on `localhost:50051`.

### 4. NestJS API

```bash
pnpm install
pnpm start:dev
```

GraphQL playground at `http://localhost:3000/graphql`.

## Usage

### Create a job

```graphql
mutation {
  createJob(input: { fileName: "/path/to/file.txt" }) {
    id
    status
    fileName
  }
}
```

### Check job status (via gRPC)

The Ruby processor automatically updates the job in the database. Poll via GraphQL:

```graphql
query {
  getJob(id: "1") {
    id
    status
    progress
    result
    error
  }
}
```

### List all jobs

```graphql
query {
  getJobs {
    id
    fileName
    status
    progress
    createdAt
  }
}
```

## Goal

The project demonstrates how to build a production-oriented backend using **NestJS, GraphQL, Ruby, gRPC, asynchronous processing, and observability** while keeping the system modular and scalable.
