# College Grievance System (CampusCare)

A web-based College Grievance and Maintenance Management System that simplifies how campus complaints are submitted, assigned, managed, and resolved.

CampusCare provides a centralized platform where students can raise complaints and track their progress, staff members can manage assigned tasks and update complaint statuses, and administrators can oversee users, departments, assignments, and complaint analytics.

## Features

### Student
- Student registration and secure login.
- Role-based student dashboard.
- Submit campus complaints with category, department, location, and description.
- Upload an optional complaint image.
- View submitted complaints and track their status.
- View staff remarks and complaint progress.

### Staff
- Role-based staff dashboard.
- View assigned complaints.
- Access complaint details.
- Update complaint status and add remarks.
- Track assigned maintenance and grievance tasks.

### Administrator
- Dedicated administrator dashboard.
- Manage students and staff.
- Manage departments.
- View and manage submitted complaints.
- Assign complaints to staff members.
- Monitor complaint status and progress.
- View complaint statistics and analytics.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, Axios, Lucide React |
| Backend | Java 17, Spring Boot, Spring MVC |
| Security | Spring Security, JWT Authentication |
| Data Access | Spring Data JPA, Hibernate |
| Database | MySQL |
| API Testing | Postman |
| Version Control | Git and GitHub |

## Project Structure

```text
CollegeGrievanceSystem/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── grievance/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   ├── pom.xml
│   └── mvnw
│
├── .gitignore
├── .gitattributes
└── README.md
```

## Prerequisites

Make sure the following software is installed:

- Java Development Kit (JDK) 17 or newer.
- Node.js 20.19+ or 22.12+.
- npm.
- MySQL Server 8 or newer.
- Git.

The project includes a Maven wrapper, so a separate Maven installation is generally not required.

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd CollegeGrievanceSystem
```

### 2. Configure the MySQL Database

Start your MySQL server and open MySQL Workbench or a MySQL terminal.

Create the project database:

```sql
CREATE DATABASE college_grievance
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

The backend uses the following database configuration:

- Database: `college_grievance`
- Host: `localhost`
- Port: `3306`
- Username: `DB_USERNAME` environment variable
- Password: `DB_PASSWORD` environment variable

Create a MySQL application user and grant access to the database if you do not already have one:

```sql
CREATE USER 'grievance_app'@'localhost'
IDENTIFIED BY 'YOUR_MYSQL_PASSWORD';

GRANT ALL PRIVILEGES ON college_grievance.*
TO 'grievance_app'@'localhost';

FLUSH PRIVILEGES;
```

If the application user already exists, update its password using `ALTER USER` instead of creating it again.

### 3. Configure Backend Environment Variables

The backend reads database credentials from environment variables.

On Windows PowerShell, run:

```powershell
$env:DB_USERNAME="grievance_app"
$env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
```

On Linux or macOS:

```bash
export DB_USERNAME=grievance_app
export DB_PASSWORD=YOUR_MYSQL_PASSWORD
```

Make sure these variables are set in the same terminal session used to start the backend.

Do not commit actual database passwords, JWT secrets, or other sensitive credentials to GitHub.

### 4. Start the Spring Boot Backend

Open a terminal at the project root:

```bash
cd grievance
```

Run the application using the Maven wrapper.

**Windows:**

```powershell
.\mvnw.cmd spring-boot:run
```

**Linux or macOS:**

```bash
./mvnw spring-boot:run
```

The backend API will be available at:

```text
http://localhost:8080
```

### 5. Start the React Frontend

Open a second terminal at the project root:

```bash
cd frontend
```

Install the required dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the URL displayed in your terminal. Normally, it is:

```text
http://localhost:5173
```

The frontend communicates with the Spring Boot backend running on port `8080`.

## Demo Login Credentials

The backend initializes development accounts when they do not already exist.

| Role | Username | Password |
|---|---|---|
| Student | `student01` | `student123` |
| Staff | `staff01` | `staff123` |
| Administrator | `admin` | `admin123` |

**Note:** These are development credentials intended for local testing. Do not use them in a production environment. Change or remove default accounts and configure secure secrets before deployment.

## API Overview

The backend exposes REST APIs under the `/api` base path.

| Module | Endpoint | Description |
|---|---|---|
| Authentication | `POST /api/auth/register` | Student registration |
| Authentication | `POST /api/auth/login` | User login |
| Student Dashboard | `/api/student/dashboard/**` | Student dashboard operations |
| Staff Dashboard | `/api/staff/dashboard/**` | Staff dashboard operations |
| Admin Dashboard | `/api/admin/dashboard/**` | Administrator dashboard operations |
| Complaints | `/api/complaints/**` | Complaint management |
| Departments | `/api/departments/**` | Department management |
| Users | `/api/users/**` | User management |
| Assignments | `/api/assignments/**` | Complaint assignment operations |

Protected endpoints require a valid JWT bearer token.

Example authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Access to protected operations is controlled through backend authentication and role-based authorization.

Student registration is publicly accessible, while staff registration is restricted to administrators.

## Complaint Management Workflow

The application follows a structured complaint management process:

1. **Complaint Submission:** A student submits a complaint with the relevant details.
2. **Initial Status:** The complaint is recorded with the `SUBMITTED` status.
3. **Admin Review:** The administrator reviews the complaint.
4. **Staff Assignment:** The administrator assigns the complaint to an appropriate staff member.
5. **Status Updates:** Assigned staff members update the complaint status and add remarks.
6. **Student Tracking:** Students can monitor the complaint progress through their dashboard.

This workflow helps maintain transparency and accountability throughout the grievance resolution process.

## Security

- JWT-based authentication.
- Spring Security for API protection.
- Role-based authorization for student, staff, and administrator operations.
- Password hashing using BCrypt.
- Protected backend endpoints.
- Database credentials managed through environment variables.

## Production Considerations

Before deploying the application:

- Configure production database credentials securely.
- Replace development JWT secrets with strong, securely managed secrets.
- Change or disable default demo accounts.
- Configure frontend API URLs for the deployed backend.
- Update backend CORS allowed origins for the production frontend domain.
- Configure database migrations and regular backups.
- Disable unnecessary development settings and SQL logging.
- Use HTTPS for production communication.

## Future Enhancements

Potential improvements include:

- Email and SMS notifications for complaint updates.
- Real-time complaint status notifications.
- Advanced complaint filtering and reporting.
- Improved analytics and performance dashboards.
- Deployment with a cloud-hosted database and backend.

## License

No license has been added to this repository yet. All rights are reserved by default unless a license is added. Add a suitable `LICENSE` file if you intend to permit reuse or distribution.

---

**College Grievance System (CampusCare)**

A centralized platform for better campus communication, transparent grievance handling, and efficient maintenance management.
