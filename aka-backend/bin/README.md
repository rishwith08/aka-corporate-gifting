# AKA Corporate Gifting Solutions - Enterprise Backend Service

This is the production-grade **Java Spring Boot 3.x** and **PostgreSQL** backend service for **AKA Corporate Gifting & Custom Merchandise Solutions**. It exposes a secure, high-performance REST API designed to power the dynamic B2B corporate frontend.

---

## 🛠️ Technology Stack

* **Java**: Version 21 (LTS)
* **Framework**: Spring Boot 3.2.x
* **Build Tool**: Maven
* **Database**: PostgreSQL (Production)
* **Security**: Spring Security (Role-based stateless sessions)
* **Session Auth**: JWT (JSON Web Token)
* **Object Mapping**: Custom Enterprise Mappers
* **Image Hosting**: Cloudinary Java SDK Integration
* **Validation**: Jakarta Standard Validation
* **Documentation**: Swagger / OpenAPI 3 (SpringDoc WebMVC)
* **Boilerplate**: Lombok

---

## 📁 Repository Directory Structure

```text
aka-backend/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/aka/gifting/
│   │   │       ├── config/          # CORS, Cloudinary, Security, OpenAPI, Database Seeder
│   │   │       ├── controller/      # REST API Controllers (Swagger Documented)
│   │   │       ├── service/         # Service Interfaces
│   │   │       │   └── impl/        # Service Implementations (Transactions, Cascading)
│   │   │       ├── repository/      # Spring Data JPA Repositories
│   │   │       ├── entity/          # JPA Hibernate Entity Models
│   │   │       ├── dto/             # Data Transfer Objects (Validation Annotated, ApiResponse)
│   │   │       ├── mapper/          # Custom Hand-crafted Enterprise Entity-DTO Mappers
│   │   │       ├── security/        # JWT Authentication Filter, Provider, User Details Service
│   │   │       ├── exception/       # ResourceNotFound, BadRequest, Global Exception Interceptor
│   │   │       └── GiftingApplication.java  # Main Application Bootstrapper
│   │   └── resources/
│   │       ├── application.properties       # Main Configuration File (Environment Placeholders)
│   │       └── static/
│   └── test/                        # JUnit integration & unit tests
├── pom.xml                          # Maven build descriptors
└── README.md                        # Project Setup & API documentation
```

---

## ⚙️ Configuration & Environment Variables

Credentials must **never** be committed to source control. The system relies on native system environment variables with resilient fallback defaults:

| Property | Environment Variable | Default Value | Description |
|---|---|---|---|
| `server.port` | `PORT` | `8080` | Port for the tomcat server |
| `spring.datasource.url` | `DB_HOST`, `DB_PORT`, `DB_NAME` | `jdbc:postgresql://localhost:5432/aka_gifting` | PostgreSQL Connection URI |
| `spring.datasource.username`| `DB_USERNAME` | `postgres` | Database Username |
| `spring.datasource.password`| `DB_PASSWORD` | `postgres` | Database Password |
| `aka.jwt.secret` | `JWT_SECRET` | *(Standard 256-bit safe secret)* | Signature verification key for JWT tokens |
| `cloudinary.cloud-name` | `CLOUDINARY_CLOUD_NAME` | *(None)* | Cloudinary Account name |
| `cloudinary.api-key` | `CLOUDINARY_API_KEY` | *(None)* | Cloudinary API Key |
| `cloudinary.api-secret` | `CLOUDINARY_API_SECRET` | *(None)* | Cloudinary Secret Token |

### 🔑 How to Generate a Secure JWT Secret Key

To create a secure 256-bit key for signing JWTs, run this terminal script in bash:
```bash
openssl rand -hex 32
```
Copy the 64-character hexadecimal result and set it as the `JWT_SECRET` environment variable.

---

## 🚀 Local Installation & Quick Start

### Prerequisites
* **Java Development Kit (JDK) 21** or higher
* **Apache Maven 3.9+**
* **PostgreSQL 15+** (Local instance running)

### Step 1: Database Setup
Create the target database inside PostgreSQL:
```sql
CREATE DATABASE aka_gifting;
```

### Step 2: Build the Application
Compile dependencies and build the packaged jar file:
```bash
mvn clean install
```

### Step 3: Launch the Service
Run the compiled jar using Maven:
```bash
mvn spring-boot:run
```
Alternatively, launch by directly calling Java:
```bash
java -jar target/gifting-backend-0.0.1-SNAPSHOT.jar
```

*Upon boot, the `DatabaseSeeder` will automatically seed a secure default Administrator account if the repository is empty:*
* **Username**: `admin`
* **Password**: `admin123`
*(Remember to modify this default password immediately after logging in for production deployments).*

---

## 📝 Complete REST API Specifications

All API response bodies return a structured, unified response object:

**Success Code (2xx)**:
```json
{
  "success": true,
  "message": "Resource retrieved successfully",
  "data": { ... }
}
```

**Failure Code (4xx / 5xx)**:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Product name is required",
    "Minimum order quantity must be at least 1"
  ]
}
```

### 🔓 Public Endpoints (Anonymous Access)

#### 🛍️ Product Catalog
* `GET /api/products` - List products (supports query parameters `category`, `search`, `page`, `size`, `sortBy`, `direction`)
* `GET /api/products/{id}` - Retrieve details of a product
* `GET /api/products/category/{categorySlug}` - Convenient shortcut for category listings

#### 📁 Categories
* `GET /api/categories` - Fetch all merchandise categories
* `GET /api/categories/{id}` - Fetch category details by id
* `GET /api/categories/slug/{slug}` - Fetch category details by slug

#### 📁 Client Case Studies
* `GET /api/projects` - List completed projects (supports `industry`, `search`, `page`, `size`, `sortBy`, `direction`)
* `GET /api/projects/{id}` - Retrieve details of a completed bulk delivery case study

#### ✉️ Inquiries & Quotes
* `POST /api/contact` - Submit a new contact/partner message
* `POST /api/quotes` - Submit a dynamic bulk quotation request (RFQ)

---

### 🔐 Administrative Endpoints (Bearer Token Header Required)

Admin endpoints require the header: `Authorization: Bearer <your_jwt_token>`

#### 🔑 Authentication
* `POST /api/auth/login` - Authenticate admin credentials and retrieve JWT
* `GET /api/auth/profile` - Retrieve full profile of the authenticated admin user

#### ⚙️ Catalog & Category Edits
* `POST /api/categories` - Add a new product category
* `PUT /api/categories/{id}` - Update details of an existing category
* `DELETE /api/categories/{id}` - Remove a category and its associated products
* `POST /api/products` - Publish a new product in the catalog
* `PUT /api/products/{id}` - Edit product details and images
* `DELETE /api/products/{id}` - Delete a product

#### ⚙️ Showcase Edits
* `POST /api/projects` - Publish a new corporate case study
* `PUT /api/projects/{id}` - Edit case study details or add gallery elements
* `DELETE /api/projects/{id}` - Delete case study

#### ⚙️ Inquiries & RFQ Resolution
* `GET /api/contact` - Retrieve lists of contact inquiries (supports `status` filter)
* `PUT /api/contact/{id}/status?status=REVIEWED` - Transition inquiry status
* `GET /api/quotes` - Retrieve lists of bulk RFQ requests (supports `status` filter)
* `PUT /api/quotes/{id}/status?status=APPROVED` - Transition RFQ status

#### 📊 Dashboard Stats
* `GET /api/dashboard/stats` - Pull system counters, pending counts, and chronological listings of the last 5 inquires.

---

## 🌐 Swagger UI Documentation

Once the application is running, open your web browser to access live, interactive Swagger API docs:
* **Interactive UI**: `http://localhost:8080/swagger-ui.html`
* **JSON Schema Specifications**: `http://localhost:8080/v3/api-docs`

---

## 🚢 Cloud Production Deployment

### Option 1: Docker Container Deployment
Create a `Dockerfile` at the root of `aka-backend/`:
```dockerfile
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY . .
RUN mvn clean package -DskipTests

FROM eclipse-temurin:21-jre-jammy
WORKDIR /app
COPY --from=build /app/target/gifting-backend-*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```
Build and run:
```bash
docker build -t aka-gifting-backend .
docker run -p 8080:8080 --env-file=.env aka-gifting-backend
```

### Option 2: Direct Jar Cloud Run
Upload the compiled `.jar` artifact to AWS Elastic Beanstalk, Google Cloud Run, Heroku, or Azure App Services. Ensure the database credentials, JWT keys, and Cloudinary settings are configured under their system environment settings.
