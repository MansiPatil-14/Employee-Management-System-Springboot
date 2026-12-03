
# Employee Management System

A full-stack Employee Management System developed using Java Spring Boot, Spring Data JPA, MySQL, and React.js. The application provides secure user authentication and employee management operations.

## Features

### Authentication
- User registration and login
- Password encryption using BCrypt
- JWT-based authentication
- Protected employee APIs
- Automatic handling of invalid or expired JWT tokens

### Employee Management
- Add new employees
- View all employees
- View individual employee details
- Update employee information
- Delete employees
- Input validation and exception handling
- Automatic creation and update timestamps

### Frontend
- Responsive registration and login pages
- Employee dashboard
- Add and edit employee forms
- Employee details view
- Delete confirmation
- Logout functionality
- Frontend form validation

## Technologies Used

### Backend
- Java 17
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- JWT
- BCrypt

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Axios
- React Router DOM
- Vite

### Tools
- Spring Tool Suite (STS)
- Visual Studio Code
- MySQL Workbench
- Postman
- Git and GitHub

## Project Structure

```text
Employee-Management-System-Springboot/
│
├── src/
│   └── main/
│       ├── java/
│       └── resources/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── README.md
│
├── pom.xml
└── README.md
```

## Database Configuration

1. Install MySQL Server and MySQL Workbench.
2. Create a database:

```sql
CREATE DATABASE employee_management;
```

3. Configure the following environment variables:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`
- `JWT_SECRET`

4. Configure the backend application properties to use these environment variables.

## How to Run the Backend

1. Open the backend project in Spring Tool Suite (STS).
2. Make sure MySQL is running.
3. Configure the required environment variables.
4. Update Maven dependencies if needed.
5. Run the main Spring Boot application class.
6. The backend will start at:

```text
http://localhost:8080
```

## How to Run the Frontend

1. Open the `frontend` folder in Visual Studio Code.
2. Open the terminal.
3. Install dependencies:

```bash
npm install
```

4. Start the React development server:

```bash
npm run dev
```

5. Open the application in your browser:

```text
http://localhost:5173
```

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

### Employee APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/employees` | Add employee |
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/{id}` | Get employee by ID |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |

Note: Employee APIs require a valid JWT token in the Authorization header using Bearer authentication.

## Testing

The application APIs were tested using Postman.

Tested functionalities include:
- User registration and login
- Invalid login credentials
- Duplicate user registration
- JWT authentication
- Employee CRUD operations
- Input validation
- Error handling

## Author

Mansi Patil

GitHub: https://github.com/MansiPatil-14
