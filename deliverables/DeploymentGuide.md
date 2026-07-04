# Second Home Deployment & Operation Manual

This guide describes the professional installation, microservices setup, database schema seeding, and multi-tenant hosting strategies for **Second Home** across cloud stacks and local developer machines.

---

## 1. System Architecture Overview

Second Home operates on a decoupling archetype:
*   **Frontend**: High-performance React (Vite) client, powered by Tailwind CSS and Framer Motion, optimized for mobile responsiveness and fluid micro-interactions.
*   **Backend**: Java 21, Spring Boot 3.3.x REST microservices layer providing role-based security filters (JWT), transactional integrity (JPA/Hibernate), and robust service registries.
*   **Database**: MySQL 8.x transactional engine supporting properties, bookings, payment ledgers, and nested reviews.
*   **AI Orchestrator**: Server-side Gemini API proxy (Node/Express gateway in this visual sandbox, with fully documented Spring equivalent prompts).

---

## 2. Spring Boot Setup & Execution

### Prerequisites
*   **Java Development Kit (JDK 21+)**
*   **Apache Maven 3.9+**
*   **MySQL Server 8.0+**

### Local Application Configuration
Navigate to `src/main/resources/application.properties` (or YAML) and define variables:

```properties
spring.application.name=second-home
server.port=8080

# MySQL Connection Configurations
spring.datasource.url=jdbc:mysql://localhost:3306/second_home?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=db_root_user
spring.datasource.password=SecureDatabasePassword2026!
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# Hibernate & DDL Auto Settings
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

# Spring Security JWT Configuration
secondhome.jwt.secret=YourSuperEncryptSecureTokenSecretKeyJWTLength256BitsMinimum!
secondhome.jwt.expirationMs=86400000
```

### Build & Run Commands
In the Spring Boot root directory, run the clean compilation:

```bash
# 1. Clean build and package the fat JAR
mvn clean package -DskipTests

# 2. Boot up the service container
java -jar target/second-home-0.0.1-SNAPSHOT.jar
```
Once booted, the backend service will listen on `http://localhost:8080`.

---

## 3. Database Initialization (MySQL)

Access your MySQL instance through your terminal, workbench, or DBeaver:

```bash
# Connect to your instance
mysql -u db_root_user -p

# Create database context
CREATE DATABASE second_home CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```
Now, execute the provided `/deliverables/schema.sql` file to bootstrap tables, constraints, foreign keys, and performant indexing rules.

---

## 4. API & Swagger Documentation

Second Home integrates **Springdoc OpenAPI** for interactive Swagger-UI panels:
*   **Swagger API Specs URL**: `http://localhost:8080/v3/api-docs`
*   **Interactive UI Sandbox**: `http://localhost:8080/swagger-ui/index.html`

### Key Endpoints Checklist

| HTTP Method | Endpoint Path | Roles | Purpose |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/login` | GUEST | JWT Issuance & Profile Seeding |
| **GET** | `/api/properties` | ALL | Retrieve and search rental catalog |
| **POST** | `/api/properties` | OWNER, ADMIN | Create a new premium room listing |
| **GET** | `/api/services` | ALL | Fetch verified home service providers |
| **POST** | `/api/bookings` | CUSTOMER | Complete checkout and charge balance |
| **POST** | `/api/ai/copilot` | ALL | Call Gemini server-side assistant |

---

## 5. Multi-Tenant Docker Deployment

To spin up the entire system instantly using Docker Compose, create a `docker-compose.yml` in the project root:

```yaml
version: '3.8'

services:
  db:
    image: mysql:8.0
    container_name: secondhome_db
    environment:
      MYSQL_ROOT_PASSWORD: SecureDatabasePassword2026!
      MYSQL_DATABASE: second_home
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql

  backend:
    image: openjdk:21-slim
    container_name: secondhome_api
    depends_on:
      - db
    ports:
      - "8080:8080"
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://db:3306/second_home?useSSL=false&serverTimezone=UTC
      SPRING_DATASOURCE_USERNAME: root
      SPRING_DATASOURCE_PASSWORD: SecureDatabasePassword2026!
    volumes:
      - ./backend-target:/app

volumes:
  mysql_data:
```

Launch the stack using:
```bash
docker-compose up -d --build
```
This is fully ready for scalable deployment in AWS Elastic Beanstalk, EC2 instances behind an Nginx reverse-proxy, or secure Cloud Run containers!
