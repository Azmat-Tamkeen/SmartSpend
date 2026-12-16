💰 SmartSpend – Expense Tracker

A full-stack MERN application designed to help users manage, track, and organize their daily expenses efficiently.

SmartSpend provides a simple and user-friendly interface for recording expenses, updating transactions, monitoring spending, and maintaining expense records with MongoDB.

---

🚀 Features

- Add Expenses: Record expenses with title, amount, category, date, and description.
- View Expenses: Display saved expense records.
- Edit Expenses: Update existing expense details.
- Delete Expenses: Remove unwanted expense records.
- Category Management: Organize expenses into categories.
- Form Validation: Prevent invalid or incomplete expense entries.
- Database Integration: Store expense information in MongoDB.
- REST API: Perform CRUD operations through Express.js APIs.
- Error Handling: Handle invalid requests and missing records.

---

🛠️ Technologies Used

Technology| Purpose
MongoDB| NoSQL database
Express.js| Backend framework
React.js| Frontend library
Node.js| JavaScript runtime
Mongoose| MongoDB object modeling
Vite| Frontend development and build tool
CSS| User interface styling
Git & GitHub| Version control and source code hosting
CodeZero AI| AI-assisted development support

---

🏗️ Application Architecture

SmartSpend follows a three-layer MERN architecture.

React Frontend → Express & Node.js Backend → MongoDB Database

How It Works

1. The user interacts with the React frontend.
2. The frontend sends HTTP requests to the backend.
3. Express.js routes the requests to the appropriate controllers.
4. Mongoose handles communication with MongoDB.
5. MongoDB stores or retrieves the expense records.
6. The backend sends the response to the frontend.

---

📁 Project Structure

The application is organized into separate frontend and backend directories for better maintainability.

Directory / File| Description
"backend/"| Backend application
"backend/config/"| Database connection configuration
"backend/models/"| Expense database schema
"backend/controllers/"| Expense operations and business logic
"backend/routes/"| REST API route definitions
"backend/server.js"| Backend server entry point
"frontend/"| React frontend application
"frontend/src/"| Frontend source code
".gitignore"| Excludes unnecessary and sensitive files
"README.md"| Project documentation

---

⚙️ Installation and Setup

Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB Atlas account or a local MongoDB instance
- Git

1. Clone the Repository

git clone https://github.com/Azmat-Tamkeen/SmartSpend.git

cd SmartSpend

2. Backend Setup

cd backend
npm install

Create a ".env" file inside the backend directory:

PORT=5000
MONGODB_URI=your_mongodb_connection_string

Start the backend using the development script configured in "backend/package.json".

3. Frontend Setup

Open another terminal:

cd frontend
npm install
npm run dev

Open the local URL displayed by Vite in your browser.

---

🔗 API Documentation

The backend provides RESTful APIs for managing expense records.

HTTP Method| Endpoint| Description
GET| "/api/health"| Check backend server status
GET| "/api/expenses"| Retrieve all expenses
POST| "/api/expenses"| Create a new expense
GET| "/api/expenses/:id"| Retrieve an expense by ID
PUT| "/api/expenses/:id"| Update an existing expense
DELETE| "/api/expenses/:id"| Delete an expense

---

🗄️ Database Design

SmartSpend uses MongoDB to store expense information.

Expense Schema

Field| Description
"title"| Name of the expense
"amount"| Expense amount
"category"| Expense category
"date"| Date of the expense
"description"| Additional expense details
"createdAt"| Record creation timestamp
"updatedAt"| Record update timestamp

Supported Categories:

- Food
- Transport
- Entertainment
- Utilities
- Other

---

🧪 Testing and Validation

The following application operations were manually tested:

Test Case| Expected Result
Add an expense| Expense is saved
View expenses| Saved records are displayed
Edit an expense| Expense details are updated
Delete an expense| Selected record is removed
Submit without required fields| Validation prevents submission
Enter a negative amount| Invalid amount is rejected
Enter zero amount| Invalid amount is rejected
Refresh the application| Saved expenses remain available

Database persistence was also checked using MongoDB Atlas.

---

🤖 AI-Assisted Development – CodeZero

CodeZero AI was used as a development assistant during the SmartSpend project.

It supported the development workflow through:

- Understanding the MERN application architecture.
- Explaining the responsibilities of backend components.
- Understanding database connectivity and data flow.
- Providing guidance on development workflows and application structure.

AI assistance was used alongside manual implementation, testing, and debugging.

---

🔮 Future Enhancements

- User authentication and authorization.
- Monthly and yearly expense reports.
- Budget management.
- Interactive expense charts.
- Export expenses to CSV or PDF.
- Improved dashboard and analytics.

---

📌 Project Information

Project Name: SmartSpend – Expense Tracker

Project Type: Full-Stack Web Application

Technology: MERN Stack

Repository: "SmartSpend on GitHub" (https://github.com/Azmat-Tamkeen/SmartSpend)

---

👨‍💻 Conclusion

SmartSpend demonstrates the development of a full-stack web application using the MERN stack. It combines a React-based user interface, RESTful backend APIs, and MongoDB database integration to provide essential expense management functionality.

The project demonstrates CRUD operations, database connectivity, validation, error handling, and modular application development.
