# EstateHub – Real Estate Management Platform

EstateHub is a full-stack real estate web application built using the MERN stack. It allows users to browse properties, search and filter listings, view property details, and submit enquiries. Authenticated users can manage property listings and access dashboard statistics.

## Technologies Used

- **Frontend:** React.js, Vite, JavaScript, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose
- **Authentication:** JWT (JSON Web Tokens), bcryptjs
- **API Communication:** Axios
- **Development Tools:** VS Code, Postman, Git, GitHub

## Features

### Property Management
- View available property listings.
- Search properties by title and location.
- Filter properties by type, status, and price range.
- View detailed property information.
- Add new property listings.
- Edit existing property details.
- Delete property listings.

### User Authentication
- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected routes for authenticated users.
- Logout functionality.

### Enquiry Management
- Submit enquiries for properties.
- View submitted enquiries.
- Update enquiry status (New, Contacted, Closed).
- Delete enquiries.
- Validate enquiry details before submission.

### Dashboard
- View total properties.
- View available, sold, and rented properties.
- View total enquiries.

## Project Structure

```text
EstateHub/
├── frontend/
│   └── src/
│       ├── services/
│       ├── components/
│       └── pages/
│
├── backend/
│   └── server/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── server.js
│       ├── .env.example
│       └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or MongoDB connection string
- Git

### 1. Clone the repository

```bash
git clone https://github.com/2300032022KNANDINIREDDY/EstateHub.git
cd EstateHub
```

### 2. Setup the backend

```bash
cd backend/server
npm install
```

Create a `.env` file inside `backend/server/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Start the backend:

```bash
npm run dev
```

### 3. Setup the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/properties` | Get all properties |
| GET | `/api/properties/:id` | Get property details |
| POST | `/api/properties` | Add a property (protected) |
| PUT | `/api/properties/:id` | Update a property (protected) |
| DELETE | `/api/properties/:id` | Delete a property (protected) |
| POST | `/api/enquiries` | Submit an enquiry |
| GET | `/api/enquiries` | Get enquiries (protected) |
| PATCH | `/api/enquiries/:id/status` | Update enquiry status (protected) |
| DELETE | `/api/enquiries/:id` | Delete an enquiry (protected) |
| GET | `/api/dashboard/stats` | Get dashboard statistics (protected) |

Protected endpoints require a valid JWT token in the Authorization header.

## Project Status

The core application functionality has been implemented and manually tested, including property management, authentication, enquiry management, and dashboard statistics.

Further improvements and documentation are ongoing.


## CodeZero – AI-Assisted Development

CodeZero, developed by Frigga Labs, was used during development to review the EstateHub application, identify potential issues, and assist with code analysis.

### Tasks Performed

**Task 1: Architecture and Authentication Review**
- Reviewed the application structure and authentication flow.
- Identified a mismatch between the backend login response and frontend expectations.
- Verified and corrected the login response handling.
- Tested the login functionality after the fix.

**Task 2: Property Management Review**
- Reviewed property creation, retrieval, updating, and deletion.
- Identified an issue with the property edit page when fetching property details failed.
- Improved error handling for failed property fetch requests.
- Verified property management functionality.

**Task 3: Enquiry Management Review**
- Reviewed enquiry creation, listing, status updates, and deletion.
- Examined backend routes, controllers, and access-control logic.
- Manually checked the identified issues and verified the relevant enquiry operations.

**Task 4: Security and API Error Handling Review**
- Reviewed authentication, authorization, API validation, and error handling.
- Improved environment variable configuration and CORS validation.
- Added cleanup of related enquiries when a property is deleted.
- Improved enquiry validation error responses.
- Reviewed rate limiting, pagination, and ownership-based access control.

### Independent Verification

The suggestions provided by CodeZero were reviewed before applying changes. Relevant functionality was manually tested using the application, API requests, and MongoDB verification.

### Remaining Limitations

- Property deletion and related enquiry deletion are not handled as a single database transaction.
- JWT role information may remain unchanged until the token expires if a user's role is modified.
- JWT tokens are stored in browser localStorage.
- Some query filters and environment configuration checks could be strengthened further.

## About

This project is part of my full-stack development learning journey. It helped me gain practical experience in building REST APIs, connecting a React frontend with a MongoDB database, implementing authentication, and managing application data.
