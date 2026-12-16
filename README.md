# 💰 SmartSpend – Expense Tracker

<p align="center">
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Express.js-Backend-black?logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-Runtime-339933?logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Vite-Build_Tool-646CFF?logo=vite&logoColor=white" alt="Vite" />
</p>

## 📌 1. Project Overview

SmartSpend is a MERN stack-based Expense Tracker application designed to help users manage their daily expenses efficiently.

Users can add, view, update, and delete expense records. The application stores expense information in MongoDB and provides a simple, user-friendly React interface.

🌐 Live Demo

- Frontend (Live Website): https://smart-spend-nine-liard.vercel.app
- Backend (API): https://smartspend-backend-7mhl.onrender.com
- Backend Health Check: https://smartspend-backend-7mhl.onrender.com/api/health
- GitHub Repository: https://github.com/Azmat-Tamkeen/SmartSpend

## ✨ 2. Features

| Feature | Description |
|---|---|
| ➕ Add Expenses | Record new expenses with the required details. |
| 📋 View Expenses | Display all recorded expense transactions. |
| ✏️ Edit Expenses | Update existing expense information. |
| 🗑️ Delete Expenses | Remove unwanted expense records. |
| ✅ Input Validation | Validate expense details and amounts. |
| 🗄️ Database Integration | Store expense records in MongoDB. |
| 🔗 RESTful APIs | Manage data through backend API operations. |
| ⚠️ Error Handling | Handle errors during API operations. |

## 🛠️ 3. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Database |
| Express.js | Backend framework |
| React.js | Frontend library |
| Node.js | Server runtime |
| Mongoose | Database modelling |
| CSS | User interface styling |
| Vite | Frontend development tool |

## 📁 4. Project Structure

The application follows a modular folder structure, separating frontend and backend responsibilities.

```text
SmartSpend/
│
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
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ 5. Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or MongoDB server
- Visual Studio Code

### Backend Installation

**Step 1:** Navigate to the backend directory.

```bash
cd backend
npm install
```

**Step 2:** Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
```

**Step 3:** Start the backend using the development script configured in `backend/package.json`.

### Frontend Installation

Open another terminal and navigate to the frontend directory.

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.


## 🔗 6. API Endpoints

The backend provides RESTful API endpoints to perform expense management operations.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check server status |
| GET | `/api/expenses` | Retrieve all expenses |
| POST | `/api/expenses` | Create a new expense |
| GET | `/api/expenses/:id` | Retrieve an expense by ID |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

## 🗄️ 7. Database Schema

The application uses MongoDB to store expense information.

### Expense Collection

| Field | Description |
|---|---|
| `title` | Name of the expense |
| `amount` | Expense amount |
| `category` | Expense category |
| `date` | Expense date |
| `description` | Optional expense description |
| `createdAt` | Record creation timestamp |
| `updatedAt` | Record update timestamp |

The application uses Mongoose schemas to define and manage expense records in MongoDB.

## 🧪 8. Testing and Validation

The following application functionalities have been manually tested.

| Test Case | Expected / Observed Result |
|---|---|
| Add expense | Expense added successfully |
| View expenses | Expenses displayed successfully |
| Edit expense | Expense updated successfully |
| Delete expense | Expense deleted successfully |
| Empty required fields | Validation prevents submission |
| Negative amount | Rejected |
| Zero amount | Rejected |
| MongoDB persistence | Data successfully stored in MongoDB |

## 🤖 9. AI-Assisted Development – CodeZero

CodeZero AI was used as an AI development assistant during the SmartSpend development workflow.

### AI-Assisted Activities

- **Project Architecture Analysis:** Analysed the MERN project structure and understood the responsibilities of frontend and backend components.
- **Backend Understanding:** Reviewed Express server configuration, routes, controllers, and Mongoose models.
- **Database Integration:** Understood the MongoDB connection and data flow between React, Express, Mongoose, and MongoDB.
- **Validation Review:** Examined expense validation requirements, including required fields and amount restrictions.
- **API Understanding:** Reviewed REST API operations, including GET, POST, PUT, and DELETE.
- **Testing and Debugging Guidance:** Used AI assistance to understand testing scenarios and possible error-handling improvements.
- **Code Quality:** Considered project organisation, maintainability, and future improvements.

## 📸 10. Screenshots

### SmartSpend Dashboard
![Dashboard](screenshots/dashboard.png)

### Add Expense
![Add Expense](screenshots/add-expense.png)

### Expense List
![Expense List](screenshots/expense-list.png)


*Screenshots can be added here as the project images become available.*

## 🔮 11. Limitations and Future Enhancements

The project can be extended with the following features:

- User authentication and login.
- Monthly and yearly expense reports.
- Expense charts and analytics.
- Improved production security.
- Automated testing.
- Deployment to a cloud hosting platform.

## 🔗 12. GitHub Repository

[![View Project](https://img.shields.io/badge/View_Project-SmartSpend_GitHub-181717?style=for-the-badge&logo=github)](https://github.com/Azmat-Tamkeen/SmartSpend)

**Repository:** [SmartSpend – GitHub](https://github.com/Azmat-Tamkeen/SmartSpend)

## 🎯 13. Conclusion

SmartSpend demonstrates the implementation of a full-stack MERN application using MongoDB, Express.js, React.js, and Node.js.

It provides expense management through CRUD operations, database integration, input validation, and REST API communication. The project also demonstrates the use of AI-assisted development tools such as CodeZero.

---

<p align="center">

  **💚 SmartSpend – Track Your Expenses, Manage Your Money!**

  Built with the MERN Stack.

</p>
