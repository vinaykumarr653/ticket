# Enterprise Ticket Management System - Spring Boot Backend

## Overview

This is the Spring Boot backend for the AI-powered Enterprise IT Support Ticket Triage System. It provides a robust RESTful API that handles ticket management, AI-powered classification, and team routing.

## Architecture

```
backend/
├── src/main/java/com/enterprise/ticket/
│   ├── config/                  # Configuration classes
│   │   └── OpenApiConfig.java
│   ├── controller/              # REST API endpoints
│   │   ├── TicketController.java
│   │   └── MetadataController.java
│   ├── dto/                     # Data Transfer Objects
│   │   ├── TicketCreateRequest.java
│   │   ├── TicketResponse.java
│   │   ├── TicketUpdateRequest.java
│   │   └── AIAnalysisResult.java
│   ├── entity/                  # JPA Entities
│   │   ├── Ticket.java
│   │   ├── Team.java
│   │   └── Category.java
│   ├── exception/               # Exception handling
│   │   ├── ResourceNotFoundException.java
│   │   └── GlobalExceptionHandler.java
│   ├── repository/              # Spring Data JPA repositories
│   │   ├── TicketRepository.java
│   │   ├── TeamRepository.java
│   │   └── CategoryRepository.java
│   ├── service/                 # Business logic services
│   │   ├── TicketService.java
│   │   └── AIAnalysisService.java
│   └── TicketManagementApplication.java
└── src/main/resources/
    └── application.yml
```

## Technology Stack

- **Java 17**
- **Spring Boot 3.2.0**
  - Spring Web (REST APIs)
  - Spring Data JPA (Database operations)
  - Spring Validation (Input validation)
  - Spring Security (Configured for demo without auth)
- **PostgreSQL** (using Supabase database)
- **Lombok** (Boilerplate reduction)
- **SpringDoc OpenAPI** (Swagger documentation)

## Features

### 1. Ticket Management
- Create new tickets with AI-powered analysis
- Retrieve tickets with pagination and search
- Update ticket status and resolution
- Delete tickets
- Team assignment updates

### 2. AI-Powered Analysis
- Automatic category classification based on keywords
- Priority level assignment (P1-P4)
- Intelligent team routing
- Root cause analysis generation
- AI-generated first response
- Duplicate detection

### 3. RESTful API Endpoints

#### Tickets
- `POST /api/tickets` - Create new ticket
- `GET /api/tickets` - Get all tickets (paginated, searchable)
- `GET /api/tickets/{id}` - Get ticket by ID
- `PUT /api/tickets/{id}` - Update ticket
- `PUT /api/tickets/{ticketId}/team/{teamId}` - Update team assignment
- `DELETE /api/tickets/{id}` - Delete ticket
- `POST /api/tickets/analyze` - Preview AI analysis

#### Metadata
- `GET /api/teams` - Get all teams
- `GET /api/categories` - Get all categories

### 4. API Documentation
- Swagger UI: http://localhost:8080/swagger-ui.html
- OpenAPI JSON: http://localhost:8080/api-docs

## Configuration

### Environment Variables

Set these in `application.yml` or as environment variables:

```bash
# Database Configuration
SPRING_DATASOURCE_URL=jdbc:postgresql://<supabase-host>:5432/postgres
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=<your-password>

# Server Configuration
SERVER_PORT=8080
```

### Application Properties

Located in `src/main/resources/application.yml`:

```yaml
server:
  port: 8080

spring:
  datasource:
    url: ${SPRING_DATASOURCE_URL}
    username: ${SPRING_DATASOURCE_USERNAME}
    password: ${SPRING_DATASOURCE_PASSWORD}
  jpa:
    hibernate:
      ddl-auto: validate
    database-platform: org.hibernate.dialect.PostgreSQLDialect

app:
  ai:
    confidence-base: 85
    confidence-range: 15
```

## Building and Running

### Prerequisites
- Java 17 or higher
- Maven 3.6+
- PostgreSQL database (Supabase)

### Build

```bash
cd backend
mvn clean package
```

### Run

```bash
mvn spring-boot:run
```

Or run the JAR directly:

```bash
java -jar target/ticket-management-system-1.0.0.jar
```

### Test

```bash
mvn test
```

## Database Schema

The backend uses the same PostgreSQL schema as the frontend Supabase integration:

### Tables
- **teams**: Support teams
- **categories**: Ticket categories
- **tickets**: Main ticket data with AI metadata

## AI Analysis Service

The `AIAnalysisService` provides rule-based AI simulation:

### Classification Logic

1. **Category Detection** (Keywords):
   - **Access Issue**: access, permission, login, authentication
   - **Data Issue**: database, data, sync, record
   - **Infrastructure**: server, network, vpn, cpu
   - **Change Request**: request, need, want
   - **Bug**: Default fallback

2. **Priority Assignment**:
   - **P1 Critical**: critical, urgent, production, outage
   - **P2 High**: high, important, timeout, failure
   - **P3 Medium**: Default
   - **P4 Low**: low, minor, request

3. **Team Routing**: Based on category mapping

4. **Confidence Score**: Randomized 85-100%

5. **SLA Prediction**: Priority-based randomization

## API Examples

### Create Ticket

```bash
curl -X POST http://localhost:8080/api/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "title": "VPN connection timeout",
    "description": "Cannot connect to VPN, getting timeout errors",
    "customerName": "John Doe",
    "customerEmail": "john.doe@company.com",
    "department": "Engineering"
  }'
```

### Get All Tickets

```bash
curl http://localhost:8080/api/tickets?page=0&size=10&sort=createdAt&direction=desc
```

### Update Ticket Status

```bash
curl -X PUT http://localhost:8080/api/tickets/{id} \
  -H "Content-Type: application/json" \
  -d '{
    "status": "IN_PROGRESS",
    "resolutionNotes": "Investigating the issue"
  }'
```

### Analyze Ticket (Preview)

```bash
curl -X POST "http://localhost:8080/api/tickets/analyze?title=VPN%20timeout&description=Cannot%20connect"
```

## Error Handling

All errors return a consistent JSON structure:

```json
{
  "timestamp": "2026-05-29T12:00:00",
  "status": 404,
  "error": "Not Found",
  "message": "Ticket not found with id: 123",
  "details": {}
}
```

## CORS Configuration

Cross-origin requests are enabled for all origins in development. For production, configure allowed origins in the controllers.

## Security

Currently configured without authentication for demo purposes. For production:

1. Enable Spring Security
2. Implement JWT authentication
3. Add role-based authorization
4. Configure CORS properly

## Monitoring

Actuator endpoints available (if enabled) at `/actuator`:
- Health check
- Metrics
- Info

## Future Enhancements

1. **Real AI Integration**: Replace keyword matching with ML models
2. **Authentication**: Add JWT-based auth
3. **Authorization**: Role-based access control
4. **Caching**: Add Redis for performance
5. **Message Queue**: Async processing with RabbitMQ/Kafka
6. **Notifications**: Email/SMS alerts
7. **Reporting**: Advanced analytics endpoints
8. **Webhooks**: Event-driven integrations

## Integration with Frontend

Update the React frontend to call Spring Boot API instead of Supabase directly:

```typescript
const API_BASE = 'http://localhost:8080/api';

// Create ticket
const response = await fetch(`${API_BASE}/tickets`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(ticketData)
});

// Get tickets
const tickets = await fetch(`${API_BASE}/tickets`);
```

## License

Enterprise Internal Use

## Support

For issues and questions, contact the development team.
