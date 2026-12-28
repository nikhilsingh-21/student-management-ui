 # 🎓 Student Management System

A responsive **Full-Stack Student Management System** developed using **Angular, Spring Boot, and PostgreSQL**. This application helps manage student records through CRUD operations, search functionality, form validation, and an interactive dashboard with permanent database storage.

## ✨ Features

- 📊 **Dashboard:** Displays total students, total courses, and average age.
- ➕ **Add Student:** Add student details including name, email, course, and age.
- 📋 **View Students:** Display student records in a table.
- ✏️ **Edit Student:** Update existing student details.
- 🗑️ **Delete Student:** Remove student records with confirmation.
- 🔍 **Search Students:** Search by name, email, or course.
- ✅ **Form Validation:** Validates required fields, email format, course name, and age (1–100).
- ⚠️ **Error Handling:** Handles validation errors and missing student records.
- 💾 **Database Storage:** Stores student records permanently in PostgreSQL.
- 📱 **Responsive Design:** Supports different screen sizes.

## 🛠️ Technologies Used

### 🎨 Frontend
- 🅰️ Angular 21
- TypeScript
- HTML5
- CSS3
- Angular Forms
- Angular Services
- Angular HttpClient

### ⚙️ Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- REST APIs
- Jakarta Validation
- Maven

### 🗄️ Database
- PostgreSQL

### 🔧 Development Tools
- Visual Studio Code
- Postman
- pgAdmin
- Git and GitHub

## 🏗️ Application Architecture

```text
Angular Frontend
      |
      | HTTP / JSON
      v
Spring Boot REST API
      |
      v
Student Controller
      |
      v
Student Service
      |
      v
Student Repository
      |
      v
PostgreSQL Database
```

## 📸 Screenshots

### 📊 Student Dashboard and List

![Student List](screenshots/student-list.png)

### 🔍 Search Functionality

![Search Result](screenshots/search-result.png)

### ✏️ Edit Student

![Edit Student](screenshots/edit-student.png)

## 🔗 REST API Endpoints

Base URL: `http://localhost:8080/api/students`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Add a student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get student by ID |
| PUT | `/api/students/{id}` | Update a student |
| DELETE | `/api/students/{id}` | Delete a student |

## 🚀 Getting Started

### 📌 Prerequisites

Install the following:

- Java JDK
- Node.js and npm
- Angular CLI
- PostgreSQL
- Git

### ⚙️ 1. Clone the Frontend Repository

```bash
git clone https://github.com/nikhilsingh-21/student-management-ui.git
```

Navigate to the project directory:

```bash
cd student-management-ui
```

Install dependencies:

```bash
npm install
```

### 🗄️ 2. Set Up the Database

Create a PostgreSQL database:

```sql
CREATE DATABASE student_management;
```

The Spring Boot application uses Spring Data JPA and Hibernate to create or update the student table.

### ⚙️ 3. Clone and Run the Backend

Open another terminal and clone the backend repository:

```bash
git clone https://github.com/nikhilsingh-21/student-management-api.git
```

Navigate into the backend directory:

```bash
cd student-management-api
```

Set the PostgreSQL password as an environment variable in PowerShell:

```powershell
$secure = Read-Host "Enter PostgreSQL password" -AsSecureString
$env:DB_PASSWORD = [System.Net.NetworkCredential]::new("", $secure).Password
```

Start the Spring Boot application:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL:

`http://localhost:8080`

### 🎨 4. Run the Angular Frontend

In the frontend terminal, execute:

```bash
ng serve
```

Open the application in your browser:

`http://localhost:4200/`

**Note:** Keep PostgreSQL and the Spring Boot backend running while using the Angular application.

## 🧪 Testing

The application was tested for:

- ✅ Creating student records
- ✅ Retrieving all students
- ✅ Retrieving students by ID
- ✅ Updating student records
- ✅ Deleting student records
- ✅ Email and age validation
- ✅ Handling missing student IDs
- ✅ PostgreSQL data persistence after backend restart
- ✅ Angular and Spring Boot API integration

## 💾 Data Storage

Student records are stored in a **PostgreSQL database** through the Spring Boot backend using Spring Data JPA and Hibernate.

Unlike the earlier in-memory implementation, student records remain available even after refreshing the browser or restarting the backend application.

## 📂 GitHub Repositories

- 🎨 **Frontend:** [student-management-ui](https://github.com/nikhilsingh-21/student-management-ui)
- ⚙️ **Backend:** [student-management-api](https://github.com/nikhilsingh-21/student-management-api)

 
⭐ Thanks for visiting this project! Feel free to explore the repositories.
