# Global HRMS (Human Resource Management System)

## 📌 Overview

Global HRMS is a comprehensive Human Resource Management System designed to automate and simplify the complete employee lifecycle—from onboarding to offboarding. It helps HR teams manage employee information, attendance, leave requests, payroll, documents, performance, and organizational workflows through a centralized platform.

The project aims to reduce manual HR processes, improve efficiency, and provide employees with a seamless self-service experience.

---

## 🚀 Features

### Employee Management
- Employee registration and profile management
- Department and designation management
- Employee document upload and verification
- Employee search and filtering

### Employee Onboarding
- Digital onboarding workflow
- Document submission
- Task assignment
- Welcome notifications

### Attendance Management
- Daily attendance tracking
- Check-in and check-out
- Attendance reports

### Leave Management
- Apply for leave
- Leave approval/rejection workflow
- Leave balance tracking
- Leave history

### Payroll Management
- Salary management
- Payroll processing
- Payslip generation
- Tax deductions

### Performance Management
- Goal tracking
- Employee performance reviews
- Feedback management

### HR Dashboard
- Employee statistics
- Attendance analytics
- Leave summaries
- HR insights

### User Roles
- Admin
- HR Manager
- Employee

---

## 🛠 Tech Stack

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript
- Bootstrap / Material UI

### Database
- PostgreSQL

### Build Tools
- Maven

### Version Control
- Git
- GitHub

---

## 📂 Project Structure

```
global-hrms/
│
├── backend/
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   ├── entities/
│   ├── security/
│   └── configuration/
│
├── frontend/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── assets/
│
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/global-hrms.git
```

### Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### Frontend

```bash
cd frontend
npm install
npm start
```

---

## Database Configuration

Configure your PostgreSQL database in:

```
application.properties
```

Example:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/hrms
spring.datasource.username=your_username
spring.datasource.password=your_password
```

---

## Future Enhancements

- Email notifications
- AI-powered resume screening
- Chatbot support
- Biometric attendance integration
- Multi-language support
- Mobile application
- Advanced analytics dashboard

---

## Learning Outcomes

- Spring Boot REST APIs
- JWT Authentication
- Database Design
- Role-Based Access Control
- React Frontend Development
- API Integration
- HR Workflow Automation

---

## Author

Harshita Gupta

---

## License

This project is developed for learning and educational purposes.
