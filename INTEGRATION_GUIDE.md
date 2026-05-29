# Spring Boot Backend Integration Guide

## Overview

This guide explains how to integrate the Spring Boot backend with the React frontend, replacing direct Supabase calls with RESTful API calls.

## Architecture Comparison

### Current Setup (Frontend + Supabase Direct)
```
React App → Supabase Client → PostgreSQL
          (Direct database access)
```

### New Setup (Frontend + Spring Boot Backend)
```
React App → Spring Boot REST API → PostgreSQL (Supabase)
          (Backend handles all business logic and AI analysis)
```

## Benefits of Spring Boot Backend

1. **Centralized Business Logic**: All AI classification and routing logic in one place
2. **Better Security**: Backend can validate and sanitize inputs
3. **Scalability**: Can handle complex operations, caching, background processing
4. **Real AI Integration Ready**: Easy to swap keyword matching with actual ML models
5. **API Versioning**: Can version APIs for backward compatibility
6. **Monitoring**: Built-in metrics and health checks
7. **Testing**: Easier to test business logic independently

## Backend Implementation

### Project Structure

```
backend/
├── pom.xml                              # Maven dependencies
├── src/main/
│   ├── java/com/enterprise/ticket/
│   │   ├── config/
│   │   │   └── OpenApiConfig.java       # Swagger configuration
│   │   ├── controller/
│   │   │   ├── TicketController.java    # Ticket REST endpoints
│   │   │   └── MetadataController.java  # Teams & Categories endpoints
│   │   ├── dto/
│   │   │   ├── TicketCreateRequest.java
│   │   │   ├── TicketResponse.java
│   │   │   ├── TicketUpdateRequest.java
│   │   │   └── AIAnalysisResult.java
│   │   ├── entity/
│   │   │   ├── Ticket.java              # JPA entity
│   │   │   ├── Team.java                # JPA entity
│   │   │   └── Category.java            # JPA entity
│   │   ├── exception/
│   │   │   ├── ResourceNotFoundException.java
│   │   │   └── GlobalExceptionHandler.java
│   │   ├── repository/
│   │   │   ├── TicketRepository.java   # Spring Data JPA
│   │   │   ├── TeamRepository.java
│   │   │   └── CategoryRepository.java
│   │   ├── service/
│   │   │   ├── TicketService.java       # Business logic
│   │   │   └── AIAnalysisService.java   # AI classification
│   │   └── TicketManagementApplication.java
│   └── resources/
│       └── application.yml              # Configuration
└── README.md
```

### Key Technologies

- **Spring Boot 3.2.0**: Main framework
- **Spring Data JPA**: Database operations
- **Spring Validation**: Input validation
- **SpringDoc OpenAPI**: Swagger UI documentation
- **Lombok**: Reduce boilerplate
- **PostgreSQL**: Database (via Supabase)

## Database Configuration

### Get Supabase Connection Details

From your `.env` file:
```
VITE_SUPABASE_URL=https://jvdwxylpukynwpmjbjli.supabase.co
```

Extract connection details:
- **Host**: `db.jvdwxylpukynwpmjbjli.supabase.co` (add `db.` prefix)
- **Port**: `5432`
- **Database**: `postgres`
- **Username**: `postgres`
- **Password**: (Get from Supabase Dashboard → Settings → Database)

### Configure Backend

Update `backend/src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://db.jvdwxylpukynwpmjbjli.supabase.co:5432/postgres
    username: postgres
    password: YOUR_SUPABASE_PASSWORD
```

Or use environment variables:
```bash
export SPRING_DATASOURCE_URL="jdbc:postgresql://db.jvdwxylpukynwpmjbjli.supabase.co:5432/postgres"
export SPRING_DATASOURCE_USERNAME="postgres"
export SPRING_DATASOURCE_PASSWORD="YOUR_SUPABASE_PASSWORD"
```

## Running the Backend

### Prerequisites
- Java 17+
- Maven 3.6+

### Build
```bash
cd backend
mvn clean package
```

### Run
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Verify
- Swagger UI: http://localhost:8080/swagger-ui.html
- Health Check: http://localhost:8080/actuator/health (if enabled)

## API Endpoints

### Tickets

#### Create Ticket
```http
POST /api/tickets
Content-Type: application/json

{
  "title": "VPN connection timeout",
  "description": "Cannot connect to company VPN",
  "customerName": "John Doe",
  "customerEmail": "john@company.com",
  "department": "Engineering"
}
```

Response:
```json
{
  "id": "uuid",
  "ticketNumber": "TKT-20260529-0042",
  "title": "VPN connection timeout",
  "category": {
    "id": "uuid",
    "name": "Infrastructure"
  },
  "priority": 2,
  "priorityLabel": "P2 High",
  "team": {
    "id": "uuid",
    "name": "Infrastructure Team"
  },
  "slaStatus": "WITHIN_SLA",
  "confidenceScore": 92,
  "aiResponse": "...",
  "rootCauseSummary": "...",
  "status": "OPEN",
  "createdAt": "2026-05-29T12:00:00"
}
```

#### Get All Tickets (Paginated)
```http
GET /api/tickets?page=0&size=10&sort=createdAt&direction=desc&search=vpn
```

#### Get Ticket by ID
```http
GET /api/tickets/{id}
```

#### Update Ticket
```http
PUT /api/tickets/{id}
Content-Type: application/json

{
  "status": "IN_PROGRESS",
  "resolutionNotes": "Investigating the issue"
}
```

#### Update Ticket Team
```http
PUT /api/tickets/{ticketId}/team/{teamId}
```

#### Delete Ticket
```http
DELETE /api/tickets/{id}
```

#### Analyze Ticket (Preview)
```http
POST /api/tickets/analyze?title=VPN%20timeout&description=Cannot%20connect
```

### Metadata

#### Get All Teams
```http
GET /api/teams
```

#### Get All Categories
```http
GET /api/categories
```

## Frontend Integration

### Option 1: Full Backend Integration (Recommended)

Replace all Supabase calls with REST API calls:

1. Create API service layer:
```typescript
// src/lib/api.ts
const API_BASE = 'http://localhost:8080/api';

export const api = {
  async getTickets(params) {
    const response = await fetch(`${API_BASE}/tickets?${new URLSearchParams(params)}`);
    return response.json();
  },

  async createTicket(ticketData) {
    const response = await fetch(`${API_BASE}/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ticketData),
    });
    return response.json();
  },

  // ... other methods
};
```

2. Update components to use API service:
```typescript
// Example: Dashboard.tsx
import { api } from '../lib/api';

async function fetchData() {
  const [ticketsRes, teamsRes, categoriesRes] = await Promise.all([
    api.getTickets({ page: currentPage, size: itemsPerPage }),
    api.getTeams(),
    api.getCategories(),
  ]);

  setTickets(ticketsRes.content);
  setTeams(teamsRes);
  setCategories(categoriesRes);
}
```

### Option 2: Hybrid Mode (Backend + Supabase Direct)

Use backend for writes, Supabase for reads:

```typescript
// Writes go through backend (AI analysis, business logic)
const ticket = await api.createTicket(ticketData);

// Reads use Supabase directly (faster for queries)
const { data } = await supabase.from('tickets').select('*');
```

### Option 3: Gradual Migration

Start with specific features on backend:

1. **Phase 1**: Move AI analysis to backend
2. **Phase 2**: Move ticket creation to backend
3. **Phase 3**: Move all operations to backend

## Environment Configuration

### Backend (.env or application.yml)
```properties
# Database
SPRING_DATASOURCE_URL=jdbc:postgresql://db.jvdwxylpukynwpmjbjli.supabase.co:5432/postgres
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=your_password

# Server
SERVER_PORT=8080

# CORS (if needed)
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

### Frontend (.env)
```properties
# Use Spring Boot backend
VITE_API_BASE_URL=http://localhost:8080/api

# Keep Supabase for fallback (optional)
VITE_SUPABASE_URL=https://jvdwxylpukynwpmjbjli.supabase.co
VITE_SUPABASE_ANON_KEY=your_key
```

## CORS Configuration

The backend is configured to accept requests from any origin (`@CrossOrigin(origins = "*")`).

For production, update the controllers:
```java
@CrossOrigin(origins = {"https://your-frontend.com", "https://staging.your-frontend.com"})
```

Or configure globally:
```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("https://your-frontend.com")
                .allowedMethods("GET", "POST", "PUT", "DELETE");
    }
}
```

## Testing

### Backend Unit Tests
```bash
cd backend
mvn test
```

### Integration Tests
```bash
mvn verify
```

### Manual API Testing

Use curl, Postman, or Swagger UI:

```bash
# Create a ticket
curl -X POST http://localhost:8080/api/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test ticket",
    "description": "Test description",
    "customerName": "Test User",
    "customerEmail": "test@example.com"
  }'

# Get all tickets
curl http://localhost:8080/api/tickets

# Analyze ticket
curl -X POST "http://localhost:8080/api/tickets/analyze?title=VPN%20timeout&description=test"
```

## Deployment

### Backend Deployment Options

1. **Docker Container**:
```dockerfile
FROM eclipse-temurin:17-jre-alpine
COPY target/ticket-management-system-1.0.0.jar app.jar
ENTRYPOINT ["java", "-jar", "/app.jar"]
```

```bash
docker build -t ticket-backend .
docker run -p 8080:8080 ticket-backend
```

2. **Cloud Platforms**:
   - AWS (Elastic Beanstalk, ECS, EC2)
   - Google Cloud (Cloud Run, GKE)
   - Azure (App Service, Container Instances)
   - Heroku
   - Railway

3. **Traditional Server**:
   - Build JAR: `mvn package`
   - Deploy: `java -jar ticket-management-system-1.0.0.jar`

### Production Configuration

Update `application-prod.yml`:

```yaml
spring:
  datasource:
    url: ${DATABASE_URL}
    username: ${DATABASE_USERNAME}
    password: ${DATABASE_PASSWORD}
  jpa:
    hibernate:
      ddl-auto: none  # Don't auto-update schema in production
    show-sql: false
  security:
    user:
      name: ${ADMIN_USERNAME}
      password: ${ADMIN_PASSWORD}

logging:
  level:
    root: WARN
    com.enterprise.ticket: INFO

server:
  port: ${PORT:8080}
  compression:
    enabled: true
  servlet:
    session:
      timeout: 30m
```

Run with profile:
```bash
java -jar app.jar --spring.profiles.active=prod
```

## Monitoring & Observability

### Add Spring Boot Actuator
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

Configure endpoints:
```yaml
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics,prometheus
  endpoint:
    health:
      show-details: when-authorized
```

Access metrics:
- Health: `/actuator/health`
- Metrics: `/actuator/metrics`
- Prometheus: `/actuator/prometheus`

## Troubleshooting

### Common Issues

1. **Connection Refused**:
   - Check if backend is running: `curl http://localhost:8080/actuator/health`
   - Verify port is not in use

2. **Database Connection Failed**:
   - Check Supabase credentials
   - Verify network access (Supabase allows all by default)
   - Check if SSL is required: `spring.datasource.url=jdbc:postgresql://...?ssl=true`

3. **CORS Errors**:
   - Verify `@CrossOrigin` annotation
   - Check frontend API base URL
   - Use browser dev tools to inspect preflight requests

4. **Empty Results**:
   - Check if database has data (run seed migration)
   - Verify JPA entities match database schema
   - Check logs for errors

### Debug Mode

Enable debug logging:
```yaml
logging:
  level:
    root: DEBUG
    org.springframework.web: DEBUG
    org.hibernate.SQL: DEBUG
```

## Next Steps

1. **Security**: Add JWT authentication
2. **Real AI**: Integrate with OpenAI or custom ML models
3. **Caching**: Add Redis for performance
4. **Async Processing**: Use message queues for workflows
5. **Notifications**: Email/SMS integration
6. **Advanced Analytics**: Add reporting endpoints
7. **Webhooks**: Event-driven integrations
8. **Rate Limiting**: Protect APIs from abuse
9. **API Versioning**: Support multiple API versions
10. **Load Balancing**: Deploy multiple instances

## Support

For issues and questions:
- Check the backend README.md
- Review Swagger API documentation
- Check application logs
- Contact the development team
