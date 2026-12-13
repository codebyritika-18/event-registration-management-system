# Event Registration Management System

## Project Overview

The **Event Registration Management System** is a full-stack web application developed to manage student registrations for college events.

Students can register for events by submitting their details through a registration form. Administrators can log in to view, search, and delete student registrations through an admin dashboard.

The project demonstrates frontend development, backend development, database connectivity, and basic web application security.

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- Spring Security

### Database
- MySQL

### Tools
- Visual Studio Code
- MySQL Workbench
- Apache Maven
- Git
- GitHub

## Features

### Student Module
- Student registration form.
- Collects student details such as name, email, phone number, college, department, year of study, and event name.
- Stores registration details in the MySQL database.
- Displays a registration confirmation with a registration ID.

### Admin Module
- Secure admin login and logout.
- Admin dashboard to view all registrations.
- Displays the total number of registrations.
- Search registrations by student name or email.
- Delete student registrations.

### Security
- Spring Security for authentication and authorization.
- CSRF protection for form submissions and API requests.
- Admin APIs require authentication.

## Project Structure

```text
event-registration/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/event_registration/
│       │       ├── controller/
│       │       ├── repository/
│       │       ├── service/
│       │       ├── Registration.java
│       │       └── SecurityConfig.java
│       │
│       └── resources/
│           ├── static/
│           │   ├── index.html
│           │   ├── style.css
│           │   ├── script.js
│           │   ├── login.html
│           │   ├── login.css
│           │   ├── login.js
│           │   ├── admin.html
│           │   ├── admin.css
│           │   └── admin.js
│           │
│           └── application.properties
│
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md
```

## Database Configuration

This project uses MySQL as its database.

Create a database named:

```sql
CREATE DATABASE registration_db;
```

Configure your local `application.properties` file with your MySQL credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/registration_db
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

spring.security.user.name=YOUR_ADMIN_USERNAME
spring.security.user.password=YOUR_ADMIN_PASSWORD
```

**Note:** Replace the placeholder values with your local credentials. Do not upload actual database or admin passwords to GitHub.

## How to Run the Project

### Prerequisites
- Java Development Kit (JDK)
- MySQL Server
- MySQL Workbench (optional)
- Git

### Steps

1. Clone the repository:

```bash
git clone https://github.com/codebyritika-18/event-registration-management-system.git
```

2. Open the project folder.

3. Create the MySQL database:

```sql
CREATE DATABASE registration_db;
```

4. Configure your local `application.properties` file with your MySQL username, password, and admin login credentials.

5. Open the terminal in the project root directory.

6. Run the Spring Boot application:

```bash
.\mvnw.cmd spring-boot:run
```

7. Open the application in your browser:

- Student Registration: `http://localhost:8080/`
- Admin Login: `http://localhost:8080/login.html`
- Admin Dashboard: `http://localhost:8080/admin.html`

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/registrations` | Register a student |
| GET | `/api/registrations` | View all registrations (admin authentication required) |
| DELETE | `/api/registrations/{id}` | Delete a registration (admin authentication required) |

## Learning Outcomes

Through this project, I learned and practised:

- Building responsive web pages using HTML and CSS.
- Handling form submissions using JavaScript.
- Connecting frontend applications with backend REST APIs.
- Developing REST APIs using Spring Boot.
- Performing database operations using Spring Data JPA and Hibernate.
- Connecting Java applications with MySQL.
- Implementing authentication and CSRF protection using Spring Security.
- Using Git and GitHub for version control and project management.

## Future Improvements

- Add an option to update registration details.
- Improve form validation and error handling.
- Enhance the admin dashboard UI.
- Deploy the application online.

## Author

**Ritika**

