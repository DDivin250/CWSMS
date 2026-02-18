🚗 SmartPark – Car Washing Sales Management System (CWSMS)
📍 Location

Rubavu District, Western Province, Rwanda

📖 Project Overview

SmartPark Car Washing Sales Management System (CWSMS) is a full-stack web application designed to digitize and automate car washing sales operations in Rubavu District.

The system replaces the traditional paper-based recording process with a modern, secure, and efficient digital platform.

It allows receptionists and administrators to:

Record car details

Select service packages

Manage customer information

Track daily sales

Generate reports

Monitor business performance

🛠 Tech Stack
🎨 Frontend

React.js

CSS / Tailwind (if used)

Axios (API communication)

⚙ Backend

Node.js

Express.js

RESTful API architecture

JWT Authentication (if implemented)

🗄 Database

MySQL

Relational database design

Structured tables for customers, services, sales, and users

🎯 Key Features

🔐 User authentication & authorization

🚘 Car registration and tracking

📦 Service package management

💰 Automatic cost calculation

📊 Sales dashboard

📅 Daily and monthly reporting

📱 Responsive design

🧱 System Architecture

Frontend (React)
⬇ REST API (Axios)
Backend (Node.js + Express)
⬇
MySQL Database

The frontend communicates with the backend through secure RESTful APIs, and the backend interacts with the MySQL database for persistent storage.

🗃 Database Structure (Example Tables)

Users

Customers

Cars

ServicePackages

Sales

Payments

Relationships are implemented using foreign keys to maintain data integrity.

🚀 Installation Guide
1️⃣ Clone the repository
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO

2️⃣ Backend Setup
cd backend
npm install


Create a .env file:

PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=cwsms
JWT_SECRET=your_secret_key


Run backend:

npm start

3️⃣ Frontend Setup
cd frontend
npm install
npm start

📊 Business Impact

This system helps SmartPark:

Reduce human errors

Improve service speed

Increase sales tracking accuracy

Improve customer record management

Provide data-driven decision making

🔒 Security Features

Password hashing

JWT-based authentication

Role-based access control

Secure API endpoints

👨‍💻 Developer

BYIRINGIRO Duc Divin
Full-Stack Developer
Rubavu, Rwanda

📌 Future Improvements

Payment gateway integration

SMS notifications

Online booking system

Advanced analytics dashboard

Deployment on cloud server
