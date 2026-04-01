# Job Board API 🚀

A RESTful API for a job board platform built with Node.js, Express, and MongoDB.
Features company management, job listings, and job applications with full authentication,
authorization, caching, and automated testing.

---

## Tech Stack

- **Runtime** — Node.js
- **Framework** — Express.js
- **Database** — MongoDB + Mongoose
- **Cache** — Redis
- **Auth** — JWT (Access Token + Refresh Token)
- **Validation** — Joi

---

## Features

- 🔐 JWT Authentication — Access Token + Refresh Token + httpOnly Cookie
- 🏢 Company Management — CRUD with ownership protection
- 💼 Job Listings — CRUD with filtering and search
- 📝 Applications — Apply to jobs with cover letter
- ⚡ Redis Caching — Cache-aside pattern for fast responses
- 🛡️ Security — Rate limiting, input validation, OWASP basics

---

## Project Structure

```
src/
├── config/          # DB, Redis, Rate Limiting
├── controllers/     # Request & Response handling
├── middlewares/     # Auth, Permissions, Validation, Error Handler
├── models/          # Mongoose Schemas
├── repositories/    # Database queries
├── routes/          # API Routes
├── services/        # Business Logic
├── utils/           # AppError, catchAsync, JWT, Cache
├── validations/     # Joi Schemas
├── app.js
└── server.js
```

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/users/register | Register a new user |
| POST | /api/users/login | Login and get tokens |
| POST | /api/users/refresh | Refresh access token |

### Companies
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/companies | Create a company |
| GET | /api/companies | Get all your companies |
| PATCH | /api/companies/:id | Update a company |
| DELETE | /api/companies/:id | Delete a company |

### Jobs
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/jobs | Create a job |
| GET | /api/jobs/:companyId | Get jobs by company |
| PATCH | /api/jobs/:id | Update a job |
| DELETE | /api/jobs/:id | Delete a job |

### Applications
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/applications | Apply to a job |
| GET | /api/applications/:jobId | Get applications by job |
| PATCH | /api/applications/:id | Update application status |
| DELETE | /api/applications/:id | Delete an application |

---

## Getting Started

### Prerequisites
- Node.js
- MongoDB
- Redis

### Installation

```bash
# Clone the repo
git clone https://github.com/your-username/job-board-api.git

# Install dependencies
cd job-board-api
npm install

# Create .env file
cp .env.example .env

# Start the server
npm start
```


## Architecture

```
Request → Validation → Controller → Service → Repository → DB
                                       ↓
                                   Redis Cache
```

Every layer has one responsibility:
- **Route** — maps URL to controller
- **Controller** — handles request/response only
- **Service** — business logic and rules
- **Repository** — database queries only

---

## License

MIT