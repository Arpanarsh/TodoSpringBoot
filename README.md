# TaskFlow — Full Stack Task Manager

A full-stack **Task Manager** built with **Spring Boot** (backend REST API) and **Vanilla JS/HTML/CSS** (frontend), powered by an embedded **H2 database**.

---

## Features

- ✅ Create, Read, Update, Delete (CRUD) tasks
- 🏷️ Priority levels: Low, Medium, High
- 📅 Due dates with overdue detection
- ✔️ Toggle tasks complete / pending
- 🔍 Filter by status and priority
- 📊 Live stats (total / completed / pending)
- ⚠️ Input validation with error messages
- 🗄️ H2 in-memory DB (zero setup) + MySQL-ready

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Spring Boot 3.2, Spring MVC |
| Persistence | Spring Data JPA, Hibernate |
| Database | H2 (embedded) / MySQL |
| Validation | Jakarta Bean Validation |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Build | Maven |

---

## Project Structure

```
todo-app/
├── src/
│   ├── main/
│   │   ├── java/com/example/todo/
│   │   │   ├── TodoApplication.java          ← Entry point
│   │   │   ├── model/Task.java               ← JPA entity
│   │   │   ├── repository/TaskRepository.java← Spring Data repo
│   │   │   ├── service/TaskService.java      ← Business logic
│   │   │   ├── controller/TaskController.java← REST API
│   │   │   └── exception/                   ← Error handling
│   │   └── resources/
│   │       ├── application.properties
│   │       ├── data.sql                      ← Seed data
│   │       └── static/                       ← Frontend
│   │           ├── index.html
│   │           ├── style.css
│   │           └── app.js
│   └── test/
└── pom.xml
```

---

## Getting Started

### Prerequisites
- Java 21+
- Maven 3.8+

### Run

```bash
git clone https://github.com/YOUR_USERNAME/todo-app.git
cd todo-app
mvn spring-boot:run
```

Open your browser at: **http://localhost:8080**

H2 Console (inspect DB): **http://localhost:8080/h2-console**
- JDBC URL: `jdbc:h2:mem:tododb`
- Username: `sa` | Password: *(leave blank)*

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tasks` | Get all tasks |
| `GET` | `/api/tasks?status=PENDING` | Filter by status |
| `GET` | `/api/tasks?priority=HIGH` | Filter by priority |
| `GET` | `/api/tasks/{id}` | Get task by ID |
| `POST` | `/api/tasks` | Create new task |
| `PUT` | `/api/tasks/{id}` | Update task |
| `PATCH` | `/api/tasks/{id}/toggle` | Toggle complete/pending |
| `DELETE` | `/api/tasks/{id}` | Delete task |
| `GET` | `/api/tasks/stats` | Get task statistics |

### Example request (create task)

```json
POST /api/tasks
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "priority": "HIGH",
  "dueDate": "2025-12-31"
}
```

---

## Switch to MySQL

1. Uncomment MySQL dependency in `pom.xml`
2. Update `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/tododb?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
```

---

## Running Tests

```bash
mvn test
```

---

## License

MIT
