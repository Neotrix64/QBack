# 🧩 QBack — Financial Intelligence API

**QBack** is a modern API built with **Hexagonal Architecture** and **Node.js ecosystem technologies**, designed to provide personalized financial calculations — including budgets, expense summaries, and country-based tax computations.

Its goal is to serve as a solid and scalable foundation for financial or economic management applications, whether personal or business-oriented.

---

## 🚀 Core Technologies

| Technology                                    | Purpose                                                                     |
| --------------------------------------------- | --------------------------------------------------------------------------- |
| **TypeScript**                                | Static typing and compile-time safety.                                      |
| **Express.js**                                | Fast and flexible backend framework for the infrastructure layer.           |
| **MongoDB**                                   | NoSQL database for flexible entity storage.                                 |
| **Mongoose**                                  | ODM for modeling and validating data schemas.                               |
| **bcrypt**                                    | Secure password hashing for user authentication.                            |
| **Hexagonal Architecture (Ports & Adapters)** | Clear separation between business logic, domain, and infrastructure layers. |

---

## 🧱 Project Architecture

```
src/
├── application/         # Use cases (application services)
├── domain/              # Domain entities and models
│   ├── models/          # Entities like User, Budget, TaxConfig, Summary
│   ├── repositories/    # Persistence interfaces (ports)
├── infrastructure/      # Adapters (infrastructure implementations)
│   ├── database/        # MongoDB connection and Mongoose models
│   ├── repositories/    # Concrete repository implementations
│   ├── controllers/     # Express controllers
│   ├── routes/          # API routes
├── config/              # Server and database configuration
├── utils/               # Utilities, helpers, and middleware
└── index.ts             # Main entry point
```

### 🔄 General Flow (Hexagonal Pattern)

```
Client → Controller → UseCase → Repository (Interface) → MongoRepository
```

---

## 📚 Core Entities

### 🧍 User

* Basic user information.
* Passwords securely hashed with **bcrypt**.
* Typical fields: `name`, `email`, `country`, `userType`, `monthlyIncome`.

### 💰 Budget

* Manages monthly or annual budgets.
* Can be calculated based on **net salary (after taxes)**.

### 📊 Summary

* Provides a financial summary including total income, expenses, and balance.

### 🏦 TaxConfig

* Configurable table for **tax rates by country and user type**.
* Enables automatic net salary calculations according to registered tax rates.

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Neotrix64/QBack
cd QBack
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment variables

Create a `.env` file in the root directory:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/qback
JWT_SECRET=your_secure_secret
```

### 4. Run the development server

```bash
npm run dev
```

---

## 🧮 Key Endpoints

| Method | Endpoint           | Description                                               |
| ------ | ------------------ | --------------------------------------------------------- |
| `POST` | `/users/register`  | Register a new user with an encrypted password.           |
| `POST` | `/users/login`     | Authenticate a user and generate a JWT token.             |
| `GET`  | `/budget/:userId`  | Retrieve the user’s budget.                               |
| `POST` | `/tax-calc`        | Calculate net salary based on country-specific tax rates. |
| `GET`  | `/summary/:userId` | Display the user’s financial summary.                     |

---

## 🔐 Security

* **bcrypt**: Password encryption before database storage.
* **JWT (JSON Web Token)**: Session-based authentication.
* **Input validation**: Enforced in controllers and models.

---

## 🧠 Example — Net Salary Calculation (`/tax-calc` endpoint)

**Request:**

```json
{
  "user_id": 1,
  "country": "Dominican Republic",
  "monthly_income": 50000
}
```

**Response:**

```json
{
  "gross_salary": 50000,
  "taxes": [
    { "name": "ISR", "rate": 15, "amount": 4000 },
    { "name": "SFS", "rate": 3.04, "amount": 1520 },
    { "name": "AFP", "rate": 2.87, "amount": 1435 }
  ],
  "total_taxes": 6955,
  "net_salary": 43045
}
```

---

## 🧩 Future Enhancements

* 🕒 Integration with official country tax rate APIs or datasets.
* 🕒 Tax versioning system (`TaxConfig` history tracking).
* 🕒 Admin dashboard with financial analytics.
* 🕒 Internationalization (i18n) support.

---

## 🧑 Collaborators

**Gustavo Ramírez**
Software Engineer | Node.js · TypeScript · MongoDB
📧 gustavo_angel27@hotmail.com
🌐 [Github](https://github.com/Neotrix64)

**Starling Jose**
Software Engineer | C# · SQL · .NET
📧 gonzalezmiranda188@gmail.com
🌐 [Github](https://github.com/starling188)
