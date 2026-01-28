# Performance Linked Incentive (PLI) System

A **Performance Linked Incentive (PLI)** management system where a **Manager** can log in, manage employees, add revenue, set/modify performance KPIs, and view PLI details.

> **Note:** This project uses **dummy data** throughout for testing/demo purposes.

---

## Features

### Manager Login
- Manager logs into the system using a Manager ID and password.

### Manage Employees
- Add employee details using:
  - **Add Employee** button
  - **Bulk Upload** button (for adding multiple employees at once)

### Manage Revenue
- Add revenue-related data using **Add Revenue** button.
- Set employee performance using **Set Performance** button.

### View PLI
- Access employee details via **Show PLI** button.
- On the **Show PLI** screen, click **Emp ID** to view detailed PLI information for that employee.
- Update employee performance using **Modify Performance** button.

---

## Demo Login Credentials (Dummy)

Use any one of the following manager credentials to log in:

- `Manager_Id`: **499** | `Password`: **Mngr@101Pass!**
- `Manager_Id`: **501** | `Password`: **Mngr@102Pass!**
- `Manager_Id`: **500** | `Password`: **HrMngr@103Pass!**
- `Manager_Id`: **503** | `Password`: **Mngr@104Pass!**
- `Manager_Id`: **506** | `Password`: **Mngr@105Pass!**
- `Manager_Id`: **525** | `Password`: **Mngr@106Pass!**

---

## Project Structure

```
UI/
  vite-project/        # React frontend (Vite)
intern_work/           # Spring Boot backend (Maven)
```

---

## Prerequisites

Make sure you have the following installed:

- **Node.js** (recommended: LTS)
- **npm** (comes with Node.js)
- **Java** (JDK 17 or compatible with your Spring Boot version)
- **Maven**
- **MySQL Server**

---

## Setup

### 1) Frontend (React + Vite)

Open a terminal and run:

```bash
cd UI/vite-project
npm i
npm run dev
```

This will start the frontend development server (Vite).

---

### 2) Backend (Spring Boot)

Open another terminal and run:

```bash
cd intern_work
mvn spring-boot:run
```

This will start the Spring Boot backend.

---

## Database Configuration (MySQL)

Update the database configuration in:

```
C:\Users\RLINTERN64\Desktop\RL Intern Dec 2025\Full Stack\intern_work\src\main\resources\application.properties
```

Set the following properties:

```properties
spring.datasource.url=jdbc:mysql://127.0.0.1:3306/intern_work?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=root
```

### Make sure the DB exists
Create the database (if not already created):

```sql
CREATE DATABASE intern_work;
```

> If your project does not auto-create tables, ensure your schema/tables are created before running the app.

---

## Running the Application (Quick Start)

1. Start **MySQL** and ensure the `intern_work` database is accessible.
2. Start the **backend**:
   - `cd intern_work`
   - `mvn spring-boot:run`
3. Start the **frontend**:
   - `cd UI/vite-project`
   - `npm i`
   - `npm run dev`
4. Open the Vite URL shown in the terminal (typically `http://localhost:5173`).

---

## Common Troubleshooting

### Backend can’t connect to MySQL
- Verify MySQL is running.
- Confirm `spring.datasource.url`, `username`, and `password` in `application.properties`.
- Ensure the database `intern_work` exists.
- If your MySQL port is not `3306`, update the URL accordingly.

### Port already in use
- Stop the process using the port (backend/frontend), or change the port in config.

### Frontend build issues
- Delete `node_modules` and reinstall:
  ```bash
  rm -rf node_modules
  npm i
  npm run dev
  ```

---

## Notes
- The system is currently configured for local development with dummy data and local MySQL.
- Login credentials provided above are meant for demo/testing only.




