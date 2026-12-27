# OpsPilot AI — System Architecture

**Status:** Proposed architecture

## 1. Overview

OpsPilot AI is designed as a multi-tenant incident intelligence
platform that helps engineering teams investigate software
failures using application events, operational documentation,
and AI-assisted analysis.

# OpsPilot AI — System Architecture

**Status:** Proposed architecture

## 1. Overview

OpsPilot AI is designed as a multi-tenant incident intelligence
platform that helps engineering teams investigate software
failures using application events, operational documentation,
and AI-assisted analysis.

The initial architecture follows a modular monolith approach
with separate background workers for asynchronous processing.

## 2. High-Level Architecture

```mermaid
flowchart TD
    A["Monitored Applications"] -->|Logs and events| B["NestJS API"]
    C["React Dashboard"] <-->|REST API| B
    B <-->|Read and write| D[("PostgreSQL")]
    B -->|Background jobs| E["Redis and BullMQ"]
    E --> F["Background Worker"]
    F <-->|Events and incidents| D
    F <-->|Investigation requests| G["OpenAI API"]
    F <-->|Document retrieval| H["pgvector in PostgreSQL"]
```

## 3. Application Components

### Frontend

Technology: React, TypeScript, Tailwind CSS and shadcn/ui.

Responsibilities:

- User authentication interfaces
- Incident dashboards
- Service health monitoring
- Incident investigation workflows
- AI-assisted investigation interface
- Operational analytics

### Backend API

Technology: Node.js and NestJS.

Responsibilities:

- Authentication and authorization
- Organization and user management
- Tenant isolation
- Event ingestion and validation
- Incident management
- API documentation

### Background Worker

Technology: Node.js, Redis and BullMQ.

Responsibilities:

- Asynchronous event processing
- Event deduplication
- Incident detection and grouping
- AI investigation processing
- Failed job retries
- Notification processing

### Database

Technology: PostgreSQL and Prisma.

Responsibilities:

- Persistent application data
- Organization and user records
- Service information
- Application events
- Incident history
- Deployment records
- Audit trails

### AI Investigation

Technology: OpenAI API and pgvector.

Responsibilities:

- Retrieve relevant operational documentation
- Analyze incident context
- Generate investigation summaries
- Identify possible root causes
- Provide supporting evidence
- Recommend actions for human review

## 4. Incident Processing Workflow

```mermaid
flowchart TD
    A["Receive application event"] --> B["Validate event"]
    B --> C{"Valid event?"}
    C -->|No| D["Reject event"]
    C -->|Yes| E["Store event and queue processing"]
    E --> F["Check incident detection rules"]
    F --> G{"Threshold reached?"}
    G -->|No| H["Continue monitoring"]
    G -->|Yes| I["Create or update incident"]
    I --> J["Display incident on dashboard"]
    J --> K["Request AI investigation"]
    K --> L["Present findings for human review"]
```

## 5. Architectural Principles

### Modularity

Application features will be organized into independent
modules with clearly defined responsibilities.

### Multi-tenancy

Each organization will have isolated access to its own
services, events, incidents and operational documentation.

### Asynchronous Processing

Time-consuming operations will run through background
workers to keep API requests responsive.

### Reliability

Background processing will include bounded retries,
duplicate prevention and failed job handling.

### Human Oversight

AI-generated recommendations will include supporting
evidence and uncertainty. Operational actions will require
human approval.

### Observability

The platform will include structured logging, application
metrics, health checks and distributed tracing.

## 6. Deployment Strategy

The planned deployment infrastructure includes:

- Docker for containerization
- Docker Compose for local development
- GitHub Actions for continuous integration and delivery
- AWS ECS Fargate for application hosting
- Amazon RDS for PostgreSQL
- Amazon S3 for document storage
- Grafana for operational monitoring

Deployment decisions will be reviewed against actual
resource requirements and operating costs.
The initial architecture follows a modular monolith approach
with separate background workers for asynchronous processing.

## 2. High-Level Architecture

```mermaid
flowchart TD
    A["Monitored Applications"] -->|Logs and events| B["NestJS API"]
    C["React Dashboard"] <-->|REST API| B
    B <-->|Read and write| D[("PostgreSQL")]
    B -->|Background jobs| E["Redis and BullMQ"]
    E --> F["Background Worker"]
    F <-->|Events and incidents| D
    F <-->|Investigation requests| G["OpenAI API"]
    F <-->|Document retrieval| H["pgvector in PostgreSQL"]
```

## 3. Application Components

### Frontend

Technology: React, TypeScript, Tailwind CSS and shadcn/ui.

Responsibilities:

- User authentication interfaces
- Incident dashboards
- Service health monitoring
- Incident investigation workflows
- AI-assisted investigation interface
- Operational analytics

### Backend API

Technology: Node.js and NestJS.

Responsibilities:

- Authentication and authorization
- Organization and user management
- Tenant isolation
- Event ingestion and validation
- Incident management
- API documentation

### Background Worker

Technology: Node.js, Redis and BullMQ.

Responsibilities:

- Asynchronous event processing
- Event deduplication
- Incident detection and grouping
- AI investigation processing
- Failed job retries
- Notification processing

### Database

Technology: PostgreSQL and Prisma.

Responsibilities:

- Persistent application data
- Organization and user records
- Service information
- Application events
- Incident history
- Deployment records
- Audit trails

### AI Investigation

Technology: OpenAI API and pgvector.

Responsibilities:

- Retrieve relevant operational documentation
- Analyze incident context
- Generate investigation summaries
- Identify possible root causes
- Provide supporting evidence
- Recommend actions for human review

## 4. Incident Processing Workflow

```mermaid
flowchart TD
    A["Receive application event"] --> B["Validate event"]
    B --> C{"Valid event?"}
    C -->|No| D["Reject event"]
    C -->|Yes| E["Store event and queue processing"]
    E --> F["Check incident detection rules"]
    F --> G{"Threshold reached?"}
    G -->|No| H["Continue monitoring"]
    G -->|Yes| I["Create or update incident"]
    I --> J["Display incident on dashboard"]
    J --> K["Request AI investigation"]
    K --> L["Present findings for human review"]
```

## 5. Architectural Principles

### Modularity

Application features will be organized into independent
modules with clearly defined responsibilities.

### Multi-tenancy

Each organization will have isolated access to its own
services, events, incidents and operational documentation.

### Asynchronous Processing

Time-consuming operations will run through background
workers to keep API requests responsive.

### Reliability

Background processing will include bounded retries,
duplicate prevention and failed job handling.

### Human Oversight

AI-generated recommendations will include supporting
evidence and uncertainty. Operational actions will require
human approval.

### Observability

The platform will include structured logging, application
metrics, health checks and distributed tracing.

## 6. Deployment Strategy

The planned deployment infrastructure includes:

- Docker for containerization
- Docker Compose for local development
- GitHub Actions for continuous integration and delivery
- AWS ECS Fargate for application hosting
- Amazon RDS for PostgreSQL
- Amazon S3 for document storage
- Grafana for operational monitoring

Deployment decisions will be reviewed against actual
resource requirements and operating costs.
