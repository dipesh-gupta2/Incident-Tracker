
# Incident Tracker Mini App

## Overview

The **Incident Tracker Mini App** is a full-stack web application designed to simulate a real production incident management workflow.
It allows engineers to create, view, search, filter, and update incidents that occur in a software system.

The goal of the project is to demonstrate:

* frontend engineering
* REST API design
* database modeling
* server-side pagination
* filtering and sorting logic
* full stack integration

The application behaves similar to a simplified version of internal incident tools used in industry (e.g., ServiceNow / Jira incidents).

---

## Tech Stack

### Frontend

* React (Vite)
* React Router DOM
* Axios (API communication)
* JavaScript

### Backend

* Node.js
* Express.js
* REST API architecture

### Database

* SQLite
* Prisma ORM

### Development Tools

* Nodemon
* npm

---

## Features

### Incident Management

* Create a new incident
* View all incidents in a table
* View detailed incident information
* Update incident status (OPEN → MITIGATED → RESOLVED)

### Data Operations

* Server-side pagination
* Server-side searching
* Server-side filtering
* Column sorting
* Indexed database queries

### User Experience

* Clickable table rows
* Loading states
* Form validation
* Responsive UI

### Database

* Automatically generated timestamps
* Optional owner and summary fields
* Seeded database with 200 records

---

## Incident Data Model

| Field     | Type                        | Description              |
| --------- | --------------------------- | ------------------------ |
| id        | UUID                        | Unique identifier        |
| title     | String                      | Incident title           |
| service   | String                      | Affected service         |
| severity  | SEV1–SEV4                   | Incident severity        |
| status    | OPEN / MITIGATED / RESOLVED | Incident lifecycle state |
| owner     | String (optional)           | Assigned engineer        |
| summary   | String (optional)           | Incident description     |
| createdAt | DateTime                    | Auto generated           |
| updatedAt | DateTime                    | Auto updated             |

---

## API Endpoints

### Create Incident

`POST /api/incidents`

Creates a new incident.

Required fields:

* title
* service
* severity

---

### Get Incidents (Paginated)

`GET /api/incidents`

Query Parameters:

| Parameter | Purpose              |
| --------- | -------------------- |
| page      | page number          |
| limit     | records per page     |
| search    | search title/service |
| severity  | filter by severity   |
| status    | filter by status     |
| sortBy    | column sorting       |
| order     | asc / desc           |

---

### Get Incident Detail

`GET /api/incidents/:id`

Returns complete information about a single incident.

---

### Update Incident

`PATCH /api/incidents/:id`

Updates incident fields (primarily status).

---

## Pagination Logic

The application uses **server-side pagination**.

The frontend sends:

```
page
limit
```

The backend calculates:

```
skip = (page - 1) * limit
take = limit
```

Prisma `findMany()` uses `skip` and `take` to return only required records.

The response includes:

* data
* total records
* current page
* total pages

This approach ensures scalability for large datasets.

---

## Database Design Decisions

Indexes are applied on:

* severity
* status
* createdAt

Reason:
Filtering and sorting operations are frequent in incident dashboards. Indexing improves query performance significantly.

---

## Seed Data

The database is seeded with **200 automatically generated incidents**.

This allows:

* testing pagination
* testing filters
* testing search performance

To seed:

```
cd backend
node prisma/seed.js
```

---

## How to Run the Project

### 1. Clone the repository

```
git clone <repository-url>
cd incident-tracker
```

---

### 2. Start Backend

```
cd backend
npm install
npx prisma migrate dev
node prisma/seed.js
npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

### 3. Start Frontend

Open a new terminal:

```
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## Testing Workflow (What the reviewer can try)

1. Open incident list
2. Navigate between pages
3. Search incidents
4. Apply severity filter
5. Apply status filter
6. Sort table columns
7. Click an incident row
8. Update status
9. Create a new incident
10. Verify it appears in the list

---

## Engineering Decisions

* **Prisma ORM** used for safe, parameterized queries
* **SQLite** chosen for zero-configuration local setup
* **Server-side pagination** for scalability
* **REST architecture** for clear separation of concerns
* **React SPA routing** for fast UI navigation
* **Indexed database queries** for performance

---

## Possible Future Improvements

* Authentication & login system
* Role based access control
* Real-time updates (WebSockets)
* Incident comments
* Email/Slack notifications
* Audit logs

---

## Conclusion

This project demonstrates a complete full-stack workflow: frontend UI, backend API, and database integration.
It models a simplified real-world incident management system and focuses on clean structure, correctness, and scalable data handling.
