# GlobalHire ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Global Job & Talent Matching Platform

GlobalHire is a full-stack web application designed to connect job seekers with employers across different countries.

The platform aims to help candidates discover international job opportunities and help employers find suitable talent through job matching.

The project is also a practical software engineering learning journey focused on building, testing, securing, and maintaining a real-world application.

---

## Project Goals

- Build a full-stack job and talent matching platform.
- Develop REST APIs using Node.js and Express.
- Store application data using MySQL.
- Build candidate and employer functionality.
- Implement job matching using Python.
- Implement secure authentication and authorization.
- Improve API performance and reliability.
- Learn professional software engineering practices.
- Gradually introduce testing, Docker, CI/CD, cloud deployment, and AI-powered features.

---

## User Roles

### Candidate

- Register and log in.
- Create and manage a candidate profile.
- Add skills and professional information.
- Browse available jobs.
- Search and filter job opportunities.
- Save jobs for later.
- Find relevant job opportunities.

### Employer

- Register and log in.
- Create and manage job listings.
- View candidate information.
- Find candidates based on skills and job requirements.

---

## Key Features Implemented

- REST API development using Node.js and Express.
- MySQL/MariaDB database integration.
- User registration and login.
- JWT-based authentication.
- Role-Based Access Control (RBAC).
- Job listing and CRUD operations.
- Job search and filtering.
- Sorting and pagination.
- Job bookmarking functionality.
- User-specific saved job status.
- Standardized API error handling.
- Swagger/OpenAPI documentation.
- Automated backend API testing.
- Python job-matching service.

Features are being developed and improved incrementally.

---

## Technology Stack

### Frontend

- HTML5
- CSS3
- Bootstrap
- JavaScript
- TypeScript (planned)
- React (planned)
- Next.js fundamentals (planned)

### Backend

- Node.js
- Express.js
- REST APIs
- JWT authentication
- Role-Based Access Control
- Python matching service

### Database

- MySQL
- MariaDB through XAMPP
- SQL

### Testing

- Node.js built-in test runner
- Supertest
- pytest
- Postman
- Automated API tests

### Development Tools

- Visual Studio Code
- Git
- GitHub
- PowerShell
- XAMPP

### API Documentation

- Swagger
- OpenAPI

### Planned Tools and Technologies

- Docker
- Docker Compose
- GitHub Actions
- AWS fundamentals
- PostgreSQL
- Redis
- Playwright
- Vitest/Jest
- AI API integration

---

## Project Structure

```text
GlobalHire/
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒâ€¦Ã¢â‚¬Å“ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ backend/
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡   ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒâ€¦Ã¢â‚¬Å“ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ routes/
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡   ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒâ€¦Ã¢â‚¬Å“ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ controllers/
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡   ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒâ€¦Ã¢â‚¬Å“ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ config/
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡   ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒâ€¦Ã¢â‚¬Å“ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ tests/
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡   ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ package.json
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒâ€¦Ã¢â‚¬Å“ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ frontend/
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒâ€¦Ã¢â‚¬Å“ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ python-service/
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡   ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒâ€¦Ã¢â‚¬Å“ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ app.py
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡   ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ tests/
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒâ€¦Ã¢â‚¬Å“ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ database/
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡   ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒâ€¦Ã¢â‚¬Å“ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ globalhire_day12.sql
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡   ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ globalhire_matching.sql
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒâ€¦Ã¢â‚¬Å“ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ README.md
ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚ÂÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ .gitignore
```

*The folder structure may evolve as development continues.*

---

## Backend API Endpoints

The backend is developed using Node.js and Express.

Base URL:

```text
http://localhost:3000
```

### Core API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend health |
| GET | `/api/jobs` | Retrieve job listings |
| GET | `/api/jobs/:id` | Retrieve a job by ID |
| POST | `/api/jobs` | Create a job |
| PUT | `/api/jobs/:id` | Update a job |
| DELETE | `/api/jobs/:id` | Delete a job |
| GET | `/api/search` | Search job listings |

### Authentication and security

The backend includes registration, login, JWT authentication, protected routes, and role-based authorization.

### Additional API capabilities

- Job bookmarking.
- User-specific saved job status.
- Pagination.
- Sorting and filtering.
- Standardized error responses.
- Swagger/OpenAPI documentation.

Refer to the Swagger documentation in the running backend for the current API specifications.

---

## Running the Project Locally

### Prerequisites

- Node.js and npm.
- MySQL/MariaDB.
- XAMPP.
- Python.
- Git.

### 1. Clone the repository

```powershell
git clone https://github.com/VishuBallolli/GlobalHire.git
cd GlobalHire
```

### 2. Start MySQL

- Open XAMPP Control Panel.
- Start MySQL.
- Verify the configured MySQL port.
- Ensure the application database is available.

### 3. Configure environment variables

Create or configure the backend `.env` file using the environment variable names expected by the application.

Example:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=your_database_name
JWT_SECRET=your_secure_secret
```

Use your own local database credentials and a secure JWT secret. Never commit real credentials or secrets to GitHub.

### 4. Install backend dependencies

```powershell
cd backend
npm.cmd install
```

### 5. Start the backend

```powershell
npm.cmd start
```

The backend should run at:

```text
http://localhost:3000
```

### 6. Test the backend

Use a browser or Postman:

```text
http://localhost:3000/api/health
http://localhost:3000/api/jobs
```

### 7. Run automated backend tests

From the backend directory:

```powershell
npm.cmd test
```

### 8. Run Python service tests

From the project root, using the appropriate Python environment:

```powershell
python -m pytest python-service/tests -v
```

*Database-dependent tests require a working and correctly configured database.*

---

## Development Progress

GlobalHire is being developed incrementally through daily learning, implementation, testing, and verification tasks.

### Completed Milestones

- **Day 1ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ15:** Initial project setup and foundational development.
- **Day 24ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ27:** Continued backend and database development.
- **Day 36:** Python matching functionality and API tests.
- **Day 37ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ38:** Database recovery investigation, validation, and backend integration.
- **Day 39ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ42:** Node.js backend learning, CRUD operations, API validation, and error handling.
- **Day 43ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ47:** Automated backend testing and JWT authentication security.
- **Day 49:** RBAC authorization testing.
- **Day 57:** Job bookmarking functionality.
- **Day 58:** User-specific saved status in job listings.
- **Day 59:** Jobs API pagination.
- **Day 60:** Swagger/OpenAPI documentation improvements.
- **Day 61:** Automated Swagger documentation tests.
- **Day 62:** Standardized backend error handling.
- **Day 63:** MySQL recovery validation and backend test stabilization.
- **Day 64:** Database indexing and backend test stability.
- **Day 65:** Measuring database index performance.
- **Day 66:** Reliable database index benchmarking.
- **Day 67:** Database query optimization and composite indexes.
- **Day 68:** MySQL EXPLAIN and query execution plans.
- **Day 69:** Advanced query optimization, ANALYZE, covering indexes, and composite-index behavior.

---

## Detailed Development History

### Day 36 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Python Matching and API Tests

- Continued development of the Python matching service.
- Added Python matching functionality.
- Added API-related tests.
- Verified that the Python service had 11 passing pytest tests.
- Committed and pushed the implementation to GitHub.

Latest Day 36 implementation commit:

`f0c130c` ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Add Python matching and API tests.

### Day 37 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Database Recovery Investigation

Investigated a MariaDB/InnoDB database issue affecting the GlobalHire application.

**Problem identified:**

Some GlobalHire tables appeared in the database, but queries failed with an InnoDB table error.

**Recovery investigation performed:**

- Investigated the MariaDB/InnoDB table issue.
- Created a safety backup of the original MySQL data directory.
- Created a separate recovery working copy.
- Verified important InnoDB file hashes between the backup and recovery copy.
- Created separate MariaDB recovery configurations.
- Started isolated recovery environments.
- Investigated missing InnoDB table registrations.
- Worked toward recovering the affected database tables.

### Day 38 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Database Recovery and Backend Integration

Successfully recovered and validated GlobalHire database records in a separate database environment.

**Database recovery and validation:**

- Recovered five database tables.
- Exported the recovered SQL data.
- Imported the recovered data into an isolated validation database.
- Verified 47 recovered records.
- Checked primary keys and unique indexes.
- Verified foreign key relationships.
- Performed cascade deletion tests inside transactions and rolled them back.
- Created a separate recovered database.
- Verified the recovered SQL data.
- Confirmed that the original damaged database remained untouched.

**Backend integration:**

- Updated Node.js backend database configuration.
- Updated Python service database connection.
- Configured application environment variables.
- Configured JWT authentication.
- Verified Node.js registration and login functionality.
- Tested duplicate registration handling with HTTP 409.
- Verified protected authentication using JWT.
- Confirmed Python database connectivity.
- Ran Python automated tests: **11 passed**.

Latest Day 38 implementation commit:

`d8634a5` ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Fix Python database connection after recovery.

### Day 39 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Node.js Backend Learning and API Verification

**Backend concepts studied:**

- Reviewed the Node.js backend project structure.
- Studied Express middleware and request handling.
- Understood the purpose of `next()` in Express middleware.
- Learned how MySQL connection pooling works using `mysql2/promise`.
- Reviewed centralized error-handling middleware.
- Practiced HTTP status codes such as 200, 201, 400, 401, 404, 409, and 500.

**Backend verification:**

- Started the Node.js backend successfully.
- Verified the server at `http://localhost:3000`.
- Tested the `GET /api/jobs` endpoint.
- Retrieved seven job records.
- Confirmed that Node.js communicated successfully with MySQL.

### Day 40 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ REST API and CRUD Fundamentals

**Topics learned:**

- REST API fundamentals.
- HTTP methods: GET, POST, PUT, DELETE.
- CRUD operations.
- Express routes and MySQL responsibilities.
- Request body validation.
- HTTP status codes.
- Parameterized SQL queries.

**Practical implementation and testing:**

- Inspected the existing Express POST `/api/jobs` route.
- Understood salary and JSON request validation.
- Verified the backend health endpoint.
- Created a Python Developer job using POST `/api/jobs`.
- Retrieved jobs using GET `/api/jobs`.
- Retrieved the newly created job using GET `/api/jobs/10`.
- Verified the saved record in phpMyAdmin.

**Verified job record:**

| Field | Value |
|---|---|
| Job ID | 10 |
| Title | Python Developer |
| Country | India |
| Salary | 60000 |

**Learning outcome:** Practiced the complete job-creation flow from an HTTP request through Express validation and MySQL insertion, followed by API and database verification.

### Day 41 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ PUT and DELETE API Testing

**Topics learned:**

- PUT and DELETE HTTP methods.
- Updating existing database records.
- Deleting database records.
- HTTP status codes 200 and 404.
- API testing using PowerShell.
- Verifying database changes through GET requests.

**Practical implementation and testing:**

- Inspected the existing Express PUT `/api/jobs/:id` route.
- Inspected the existing Express DELETE `/api/jobs/:id` route.
- Updated Job ID 10 using PUT.
- Changed the Python Developer salary from 60000 to 75000.
- Verified the updated record using GET.
- Deleted Job ID 10 using DELETE.
- Verified that GET returned 404 Job Not Found afterward.

**Learning outcome:** Practiced updating and deleting database records through Express REST APIs and verified the results using HTTP requests.

### Day 42 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ API Validation and Error Handling

**Topics learned:**

- API input validation.
- Validating positive integer IDs.
- HTTP status codes: 400, 404, and 500.
- Centralized Express error-handling middleware.
- Handling malformed JSON requests.
- Database connection testing.

**Practical implementation and testing:**

- Inspected the `validateJobId()` function.
- Reviewed POST and PUT job validation.
- Reviewed centralized error-handling middleware.
- Tested invalid job titles.
- Tested negative and string salary values.
- Tested invalid and zero job IDs.
- Tested valid but non-existing job IDs.
- Tested malformed JSON request bodies.
- Verified the MySQL database connection using `test-db.js`.

**Learning outcome:** Learned how to validate API inputs, handle invalid requests, return appropriate HTTP status codes, manage unexpected errors, and verify database connectivity.

### Day 43 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Automated Backend API Testing

**Topics learned:**

- Automated testing with the Node.js built-in test runner.
- HTTP endpoint testing using Supertest.
- Testing API status codes and JSON responses.
- Testing successful and unsuccessful API requests.
- Managing MySQL connection pool cleanup during automated tests.

**Practical implementation:**

- Installed Supertest as a development dependency.
- Exported the Express application for automated testing.
- Created `backend/tests/api.test.js`.
- Tested health, jobs, and individual job endpoints.
- Tested invalid job IDs.
- Tested non-existing job IDs.
- Added MySQL connection pool cleanup after API tests.
- Executed the backend test suite.

**Verified results:** 6 passed, 0 failed.

### Day 44 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Search API Testing

**Completed tasks:**

- Reviewed the existing `GET /api/search` endpoint.
- Understood title and country search filters.
- Added an automated search API test.
- Verified that the search endpoint returns job listings.
- Started MySQL and verified database connectivity.
- Executed the complete backend test suite.

**Verified results:** 7 passed, 0 failed.

### Day 45 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Authentication API Testing

**Completed tasks:**

- Reviewed JWT authentication middleware.
- Understood Bearer token validation.
- Tested the protected `GET /api/auth/me` endpoint.
- Verified that requests without authentication tokens return HTTP 401.
- Verified that invalid JWT tokens return HTTP 401.
- Tested login email validation.
- Tested empty password validation.
- Used Supertest and the Node.js built-in test runner.
- Verified successful MySQL connectivity.

**Verified results:** 11 passed, 0 failed.

### Day 46 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Successful Login and JWT Profile Access Testing

**Completed tasks:**

- Added automated tests for successful user login.
- Verified JWT token generation and response structure.
- Verified Bearer token authentication.
- Tested protected user profile access using a valid JWT.
- Created a temporary test user through the registration API.
- Added automatic cleanup of the temporary test user.

**Verified results:**

- Total tests: 13
- Passed: 13
- Failed: 0

**Learning outcome:** Successfully tested the authentication flow: registration ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ login ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ JWT generation ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ protected profile access.

### Day 47 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ JWT Authentication Security Testing

**Completed tasks:**

- Added automated tests for expired JWT tokens.
- Added automated tests for tampered JWT tokens.
- Verified rejection of missing and invalid authentication tokens.
- Verified successful login and JWT generation.
- Verified protected user profile access using a valid JWT.
- Executed the complete backend test suite using `npm.cmd test`.

**Verified results:**

| Test | Result |
|---|---|
| MySQL database connection | Passed |
| Health and Jobs APIs | Passed |
| Search API | Passed |
| Missing JWT token | Passed |
| Invalid JWT token | Passed |
| Expired JWT token | Passed |
| Tampered JWT token | Passed |
| Successful login | Passed |
| Authenticated user profile | Passed |
| Total automated tests | 15 passed, 0 failed |

**Learning outcome:** Learned how to test JWT authentication security and reject missing, invalid, expired, and tampered authentication tokens.

### Day 49 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Role-Based Access Control Testing

- Continued backend authorization development.
- Tested role-based access restrictions.
- Worked on candidate and administrator access behavior.
- Verified authorization responses through automated tests.

### Day 57 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Job Bookmarking Feature

- Implemented job bookmarking functionality.
- Added support for saving jobs.
- Worked on user-specific saved job records.
- Tested bookmarking behavior and database interactions.

**Latest Day 57 commit:** `91535d5` ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Add job bookmarking feature.

### Day 58 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ User-Specific Saved Job Status

- Improved the jobs API with user-specific saved status.
- Added optional JWT-based saved-job information.
- Verified that authenticated users can identify jobs they have saved.
- Tested saved status behavior.

**Latest Day 58 commit:** `8cb9cb4` ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Add saved status to job listings.

### Day 59 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Jobs API Pagination

- Implemented pagination for the jobs API.
- Added support for retrieving job listings in pages.
- Worked on pagination parameters and response behavior.
- Tested the updated jobs API.

**Latest Day 59 commit:** `16fdfa1` ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Add pagination to jobs API.

### Day 60 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Swagger/OpenAPI Documentation

- Improved backend API documentation.
- Worked with Swagger and OpenAPI specifications.
- Documented jobs API behavior.
- Improved API documentation for easier testing and understanding.

**Latest Day 60 commit:** `3be5158` ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Improve jobs API Swagger documentation.

### Day 61 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Automated Swagger Documentation Tests

- Added automated tests for Swagger/OpenAPI documentation.
- Verified the API documentation specification.
- Tested documentation-related behavior.
- Executed the complete backend test suite.

**Verified results:** 59 passed, 0 failed.

**Latest Day 61 commit:** `c770171` ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Add automated Swagger documentation tests.

### Day 62 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Standardized API Error Handling

- Improved centralized backend error handling.
- Standardized API error responses.
- Added safe handling for malformed JSON request bodies.
- Verified appropriate HTTP status codes.
- Ensured unexpected errors return safe messages rather than exposing internal details.
- Tested the error-handling implementation.

**Latest Day 62 commit:** `4f39a2a` ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ Add standardized API error handling.

### Day 63 ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ MySQL Recovery Validation and Backend Test Stabilization

Investigated and resolved the test-environment database problems affecting backend verification.

**Database recovery and validation:**

- Investigated MySQL/MariaDB InnoDB table issues.
- Created and verified a full safety backup of the original database data directory.
- Preserved the original database files.
- Exported recovered SQL data.
- Created a separate isolated validation database.
- Imported and verified recovered records.
- Validated the database schema required by the backend.
- Verified the active backend database connection.
- Created required test-environment database structures.
- Confirmed that the original damaged database remained untouched.

**Backend testing:**

- Verified the active MySQL database connection.
- Tested the backend against the isolated validation database.
- Executed the complete automated backend test suite using `npm.cmd test`.
- Verified authentication, authorization, jobs, search, pagination, bookmarking, Swagger documentation, and error handling.

**Final verified backend test results:**

<PRIVATE_PERSON> 

| Result | Count |
|---|---:|
| Total tests | 63 |
| Passed | 63 |
| Failed | 0 |
| Cancelled | 0 |
| Skipped | 0 |

**Learning outcome:** Learned how to investigate database recovery problems, preserve original data, validate recovered database structures, configure an isolated testing environment, and stabilize backend automated tests.

**Status: Completed**

---

### Day 64 - Database Indexing and Test Stability

**Database indexing:**
- Inspected existing indexes using `SHOW INDEX`.
- Created secondary indexes on `jobs.country` and `jobs.salary` in the isolated test database.
- Used `EXPLAIN` to inspect query execution plans.
- Observed that MySQL may choose a full table scan for a small table.
- Learned why a leading-wildcard search such as `LIKE '%developer%'` cannot efficiently use a normal B-tree index.

**Automated test stability:**
- Identified a duplicate fixed email in the authentication test setup.
- Changed the test email to a dynamically generated unique email.
- Re-ran the complete backend test suite.

**Verified results:** 63 tests passed, 0 failed.

**Commit:** `7c55b74` - Make authentication test email unique.

**Status: Completed**

### Day 65 - Measure Index Performance

**Query analysis:**
- Checked the jobs table record count and existing indexes.
- Used `EXPLAIN` for country and salary filtering queries.
- Observed `ALL` access type when MySQL selected a full table scan.
- Used `FORCE INDEX` as a learning experiment.
- Observed `ref` access type when the country index was forced.
- Compared normal and forced-index query timings.

**Observed experiment:**

| Query | Time |
|---|---:|
| Normal country query | 0.0009 seconds |
| Forced-index country query | 0.0013 seconds |

Both queries returned six rows. These were single-run measurements on a small table, not reliable performance benchmarks.

**Learning outcomes:**
- Understood `ALL`, `ref`, `possible_keys`, and `key` in EXPLAIN output.
- Learned that MySQL's optimizer considers table size and query cost.
- Understood that indexes do not guarantee faster queries.
- Identified the need for repeated measurements using a separate representative test dataset.

**Status: Learning session completed**

---
### Day 66 - Reliable Database Index Benchmarking

**Benchmark environment:**
- Created a separate database named `globalhire_benchmark_day66`.
- Created a `benchmark_jobs` table.
- Generated and verified 50,000 sample job records.
- Kept all experiments separate from the actual GlobalHire project database.

**Country index experiment:**
- Measured the country-filter query five times before indexing.
- Created `idx_benchmark_country` on `country`.
- Used `EXPLAIN` to compare query execution plans.
- Observed a change from `ALL` to `ref`.
- Estimated rows examined changed from 50,096 to 17,998.
- Verified that 10,000 records matched the country filter.

**Company index experiment:**
- Inspected the execution plan before creating an index.
- Created `idx_benchmark_company` on `company`.
- Observed a change from `ALL` to `ref`.
- Estimated rows examined changed from 50,096 to 500.
- Verified that 500 records matched the company filter.

**Repeated country-query timing experiment:**

| Run | Before index | After index |
|---|---:|---:|
| 1 | 0.0012 s | 0.0019 s |
| 2 | 0.0013 s | 0.0014 s |
| 3 | 0.0017 s | 0.0012 s |
| 4 | 0.0010 s | 0.0017 s |
| 5 | 0.0010 s | 0.0016 s |
| **Average** | **0.00124 s** | **0.00156 s** |

These very small phpMyAdmin timing measurements are noisy and do not establish that the index made the query slower. The execution plan changed, but reliable performance conclusions require more controlled benchmarking.

**Learning outcomes:**
- Practiced database index creation and verification.
- Understood `ALL`, `ref`, `possible_keys`, and `key`.
- Learned about index selectivity and query execution plans.
- Compared full table scans with indexed lookups.
- Understood index storage and write-operation trade-offs.
- Learned why indexes do not guarantee faster execution for every query.

**Status: Learning session completed**

---
### Day 67 - Database Query Optimization and Composite Indexes

**Benchmark environment:**
- Continued using the separate `globalhire_benchmark_day66` database.
- Used the existing `benchmark_jobs` table containing 50,000 sample records.
- Kept all experiments separate from the actual GlobalHire project database.

**Composite index experiment:**
- Inspected existing single-column indexes on `country` and `company`.
- Created a composite index named `idx_country_company` on `(country, company)`.
- Verified the index column order using `SHOW INDEX`.
- Learned the leftmost-prefix rule and why composite index column order matters.

**Execution plan comparison:**
- Used `EXPLAIN` to inspect the normal query execution plan.
- Normal plan used `index_merge` with `idx_benchmark_company` and `idx_country_company`.
- Tested a forced composite-index plan using `FORCE INDEX`.
- Forced plan used `ref` with both indexed columns.
- Normal plan estimated 189 rows; forced plan estimated 500 rows.
- Verified that both queries returned the same 500 matching records.

**Repeated query timing experiment:**

| Measurement | Normal query | Forced composite index |
|---|---:|---:|
| Number of runs | 7 | 5 |
| Median time | 0.0018 s | 0.0011 s |
| Matching records | 500 | 500 |

These small phpMyAdmin timing measurements are affected by caching and measurement variability. They do not prove that forcing an index is always faster. The optimizer should normally choose the execution plan based on estimated cost and available statistics.

**Learning outcomes:**
- Understood composite indexes and column order.
- Practiced the leftmost-prefix rule.
- Compared single-column and composite indexes.
- Used `EXPLAIN` to understand `index_merge` and `ref` access types.
- Practiced `FORCE INDEX` for controlled testing.
- Compared repeated query timings using medians.
- Learned why MySQL's query optimizer should normally choose the index.

**Status: Learning session completed**

---
### Day 68 - MySQL EXPLAIN and Query Execution Plans

**Execution plan fundamentals:**
- Practiced EXPLAIN to inspect MySQL/MariaDB query execution plans.
- Compared full table scans (ALL), index scans, range scans, ref, const, and eq_ref access types.
- Inspected possible_keys, key, rows, and Extra columns.
- Understood why an optimizer may choose a table scan even when an index exists.

**Index and sorting experiments:**
- Compared normal sorting with index-assisted sorting using ORDER BY.
- Practiced FORCE INDEX for controlled experiments.
- Investigated Using filesort and understood that it does not necessarily mean disk-based sorting.
- Practiced covering index queries and identified Using index.
- Examined how SELECT * and selecting specific columns can affect execution plans.
- Studied LIMIT with filtering and sorting.

**Actual execution analysis:**
- Compared EXPLAIN estimates with actual execution statistics using ANALYZE.
- Observed estimated rows of 5 and actual r_rows of 3.
- Compared filtered and r_filtered values.

**JOIN execution plans:**
- Inspected indexes on jobs, users, and saved_jobs.
- Verified the actual database schema before constructing JOIN queries.
- Practiced a three-table JOIN involving saved_jobs, users, and jobs.
- Observed ALL for saved_jobs and eq_ref lookups using the PRIMARY indexes of users and jobs.

**Learning outcomes:**
- Learned to read and interpret execution plans.
- Understood index selection, covering indexes, and sorting operations.
- Compared estimated and actual execution statistics.
- Practiced analyzing multi-table JOIN execution plans.
- Learned that indexes and optimizer decisions must be evaluated using realistic data and execution measurements.

**Status: Learning session completed**

---
### Day 69 - Advanced Database Query Optimization

**Benchmark environment:**
- Used the separate `globalhire_benchmark_day66` database.
- Analyzed a benchmark table containing 50,000 records.
- Preserved the existing indexes and database structure.

**Query optimization experiments:**
- Analyzed country-based filtering and data distribution.
- Compared `index_merge` and `ref` access types.
- Investigated single-column and composite-index selection.
- Used `FORCE INDEX` for controlled experiments.

**Actual execution analysis:**
- Used `ANALYZE` to compare estimated rows with actual execution statistics.
- Observed 189 estimated rows and 500 actual rows with the normal index-merge plan.
- Observed 500 estimated rows and 500 actual rows with the forced composite-index plan.
- Verified both approaches returned the same 500 matching records.

**Covering and composite indexes:**
- Identified covering-index access using `Using index`.
- Compared covering and non-covering queries.
- Practiced the leftmost-prefix rule for composite indexes.
- Investigated how composite-index column order affects index selection.

**Learning outcomes:**
- Understood index-merge execution plans.
- Learned to compare optimizer estimates with actual execution statistics.
- Understood covering-index behavior.
- Practiced composite-index analysis.
- Learned that execution plans and row estimates alone do not establish which query is faster.

**Status: Learning session completed**

---
## Current Project Status
**Project:** GlobalHire

**Current milestone:** Day 69 - Advanced Database Query Optimization

**Backend:** Node.js and Express

**Matching service:** Python

**Database:** MySQL / MariaDB

**Authentication:** JWT

**Authorization:** Role-Based Access Control (RBAC)

**API Documentation:** Swagger / OpenAPI

**Automated Backend Tests:** 63 passed, 0 failed (last verified Day 64)

**Python Matching Service Tests:** 11 passed (last verified Day 36)

**Database Learning:** Single-column and composite indexes, EXPLAIN, query optimization, and benchmarking

**Version Control:** Git and GitHub

**Current branch:** `main`

**Latest pushed implementation commit:** `7c55b74`

**Next milestone:** Continue practical database performance optimization and benchmarking.

---
## Development Workflow

The project follows a practical software development workflow:

1. Understand the task.
2. Plan the implementation.
3. Write and organize the code.
4. Configure the database and backend.
5. Test APIs using Postman.
6. Run automated tests.
7. Debug and fix issues.
8. Review Git changes.
9. Commit completed work.
10. Push changes to GitHub.

---

## Planned Roadmap

The following technologies and features will be introduced gradually.

### Frontend Development

- Responsive UI.
- TypeScript.
- React.
- Next.js fundamentals.
- Accessibility.
- Frontend performance.
- Frontend testing.

### Backend Development

- Authentication and authorization.
- Secure password handling.
- Sessions, cookies, and JWT.
- OAuth/OIDC fundamentals.
- Input validation.
- API documentation.
- Backend testing.
- GraphQL awareness.

### Database Development

- Advanced SQL.
- PostgreSQL.
- Database relationships.
- Joins and indexes.
- Transactions.
- Database migrations.
- Database optimization.
- NoSQL fundamentals.

### Software Engineering

- Data Structures and Algorithms.
- Object-Oriented Programming.
- SOLID principles.
- Design patterns.
- Clean code.
- Debugging.
- Code reviews.
- Linux and networking fundamentals.
- HTTP fundamentals.

### Testing

- Unit testing.
- Integration testing.
- API testing.
- End-to-end testing.
- Vitest/Jest.
- Playwright.

### DevOps and Cloud

- Docker and Docker Compose.
- GitHub Actions.
- CI/CD pipelines.
- AWS fundamentals.
- Cloud deployment.
- Environment and secrets management.
- Logging and monitoring.
- Application reliability.

### Advanced Backend Concepts

- Redis caching.
- Background jobs.
- Message queues.
- Distributed systems fundamentals.
- Basic system design.

### AI Integration

- AI API integration.
- Structured AI outputs.
- Embeddings.
- Semantic search.
- Retrieval-Augmented Generation (RAG).
- AI evaluation.
- Privacy and cost management.
- Error handling.

---

## Future Projects

After strengthening the foundations of GlobalHire, additional focused projects will be developed:

- **MiniScale:** A distributed-systems learning project.
- **Verity AI:** An AI-powered research assistant.

These are planned future projects, not completed features of GlobalHire.

---

## Career Preparation

The long-term learning plan also includes:

- Professional English communication.
- Technical interview preparation.
- Data Structures and Algorithms.
- Resume and LinkedIn development.
- GitHub portfolio improvement.
- Practical project experience.
- Internship applications.
- International software engineering opportunities.
- Understanding international hiring and visa requirements.

---

## GitHub Repository

[GlobalHire ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ GitHub Repository](https://github.com/VishuBallolli/GlobalHire)

---

## Learning Philosophy

GlobalHire is being developed as a practical learning project.

The goal is not simply to finish a project, but to understand how real-world software applications are designed, developed, tested, debugged, deployed, and maintained.

New technologies and advanced features will be introduced progressively as the foundational concepts become stronger.

The project distinguishes between implemented features, tested capabilities, and future learning goals. The objective is to build genuine practical engineering skills through consistent development and verification.
