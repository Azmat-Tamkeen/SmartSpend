SmartSpend – Expense Tracker

1. Project Overview

SmartSpend is a MERN stack-based Expense Tracker application designed to help users manage their daily expenses efficiently. Users can add, view, update, and delete expense records. The application stores expense information in MongoDB and provides a simple, user-friendly React interface.

2. Features

- Add new expenses.
- View all recorded expenses.
- Edit existing expenses.
- Delete expenses.
- Expense input validation.
- MongoDB database integration.
- RESTful API development.
- Frontend and backend communication.
- Error handling for API operations.

3. Technologies Used

Technology| Purpose
MongoDB Atlas| Database
Express.js| Backend framework
React.js| Frontend library
Node.js| Server runtime
Mongoose| Database modelling
CSS| User interface styling
Vite| Frontend development tool

4. Project Structure
    SmartSpend/
    ├── backend/
    │   ├── config/
    │   │   └── db.js
    │   ├── models/
    │   │   └── Expense.js
    │   ├── controllers/
    │   │   └── expenseController.js
    │   ├── routes/
    │   │   └── expenseRoutes.js
    │   ├── server.js
    │   └── package.json
    │
    ├── frontend/
    │   ├── src/
    │   └── package.json
    │
    ├── .gitignore
    └── README.md

5. Installation and Setup

Prerequisites

- Node.js
- npm
- MongoDB Atlas account or MongoDB server
- Visual Studio Code

Backend Installation

cd backend
npm install

Create a ".env" file inside the backend folder:

PORT=5000
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development

Start the backend using the development script configured in "backend/package.json".

Frontend Installation

Open another terminal:

cd frontend
npm install
npm run dev

Open the local URL provided by Vite in your browser.

Note: Never upload your actual ".env" file or database credentials to GitHub.

6. API Endpoints

HTTP Method| Endpoint| Description
GET| "/api/health"| Check server status
GET| "/api/expenses"| Retrieve all expenses
POST| "/api/expenses"| Create a new expense
GET| "/api/expenses/:id"| Retrieve an expense by ID
PUT| "/api/expenses/:id"| Update an expense
DELETE| "/api/expenses/:id"| Delete an expense

7. Database Schema

The Expense collection contains the following fields:

Field| Description
title| Name of the expense
amount| Expense amount
category| Expense category
date| Expense date
description| Optional expense description
createdAt| Record creation timestamp
updatedAt| Record update timestamp

The application uses Mongoose schemas to define and manage expense records in MongoDB.

8. Testing and Validation

The following application functionalities have been manually tested:

Test Case| Expected/Observed Result
Add expense| Expense added successfully
View expenses| Expenses displayed successfully
Edit expense| Expense updated successfully
Delete expense| Expense deleted successfully
Empty required fields| Validation prevents submission
Negative amount| Rejected
Zero amount| Rejected
MongoDB persistence| Data successfully stored in MongoDB

9. AI-Assisted Development – CodeZero

CodeZero AI was used as an AI development assistant throughout the SmartSpend development workflow.

AI-Assisted Activities

- Project Architecture Analysis: Analysed the MERN project structure and understood the responsibilities of frontend and backend components.
- Backend Understanding: Reviewed Express server configuration, routes, controllers, and Mongoose models.
- Database Integration: Understood the MongoDB connection and data flow between React, Express, Mongoose, and MongoDB.
- Validation Review: Examined expense validation requirements, including required fields and amount restrictions.
- API Understanding: Reviewed REST API operations, including GET, POST, PUT, and DELETE.
- Testing and Debugging Guidance: Used AI assistance to understand testing scenarios and possible error-handling improvements.
- Code Quality: Considered project organisation, maintainability, and future improvements.

10. Screenshots

Application screenshots can be added here to demonstrate the working project.

Suggested screenshots:

1. SmartSpend dashboard.
2. Add expense form.
3. Expense list.
4. Edit expense functionality.
5. MongoDB database collection.

11. Limitations and Future Enhancements

- User authentication and login.
- Monthly and yearly expense reports.
- Expense charts and analytics.
- Improved production security.
- Automated testing.
- Deployment to a cloud hosting platform.

12. GitHub Repository

"SmartSpend – GitHub Repository" (https://github.com/Azmat-Tamkeen/SmartSpend)

13. Conclusion

SmartSpend demonstrates the implementation of a full-stack MERN application using MongoDB, Express.js, React.js, and Node.js. It provides expense management through CRUD operations, database integration, input validation, and REST API communication. The project also demonstrates the use of AI-assisted development tools such as CodeZero.
