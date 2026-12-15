# College Grievance System

A web application for submitting, assigning, and tracking college campus grievances. Students can raise issues and follow their progress, staff can manage assigned work, and administrators can oversee complaints, departments, users, and analytics.

## Features

- Role-based dashboards for students, staff, and administrators
- Student registration and JWT-based login
- Complaint submission with category, department, location, description, and optional image
- Complaint assignment and status tracking, including staff remarks
- Department and user management for administrators
- Complaint statistics and analytics

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite, Axios, Lucide React |
| Backend | Java 17, Spring Boot, Spring MVC, Spring Security, Spring Data JPA |
| Database | MySQL |
| Authentication | JSON Web Tokens (JWT) |

## Project structure

```text
CollegeGrievanceSystem/
├── frontend/   # React and Vite application
└── grievance/  # Spring Boot REST API
```

## Prerequisites

- Java 17 or newer
- Maven 3.9 or newer
- Node.js 20.19+ or 22.12+ and npm
- MySQL 8 or newer

## Run locally

### 1. Set up MySQL

Create a database:

```sql
CREATE DATABASE college_grievance;
```

Set the database connection using environment variables. The URL and username default to `jdbc:mysql://localhost:3306/college_grievance` and `root`; set `DB_PASSWORD` to your local MySQL password. For a different setup, use `DB_URL` and `DB_USERNAME` as well. Keep credentials out of source control.

### 2. Start the backend

From the repository root:

```bash
cd grievance
./mvnw spring-boot:run
```

On Windows, use `mvnw.cmd spring-boot:run`. If the Maven wrapper is not available, use `mvn spring-boot:run` with Maven installed. The API starts at `http://localhost:8080`.

### 3. Start the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`). The frontend currently calls the backend at `http://localhost:8080`.

## Demo accounts

On startup, the backend creates these development accounts if they do not already exist:

| Role | Username | Password |
| --- | --- | --- |
| Student | `student01` | `student123` |
| Staff | `staff01` | `staff123` |
| Admin | `admin` | `admin123` |

These credentials are for local development only. Change or remove the seeded accounts and configure secure secrets before deploying this application.

## API overview

The API is rooted at `/api` and uses bearer tokens for protected requests.

| Area | Routes |
| --- | --- |
| Authentication | `POST /api/auth/register`, `POST /api/auth/login` |
| Student dashboard | `/api/student/dashboard/**` |
| Staff dashboard | `/api/staff/dashboard/**` |
| Admin dashboard | `/api/admin/dashboard/**` |
| Complaints | `/api/complaints/**` |
| Departments | `/api/departments/**` |
| Users and assignments | `/api/users/**`, `/api/assignments/**` |

Authorization is enforced by the backend according to user role. Student registration is public; staff registration is restricted to administrators.

## Production notes

- Replace local database credentials and configure secrets outside source control.
- Change or disable the development accounts initialized by the backend.
- Update the frontend API URL and backend CORS allowed origins for the deployed domains.
- Configure production database migration and backup practices before handling real data.

## License

No license has been added yet. Add a `LICENSE` file before granting reuse or distribution rights.
