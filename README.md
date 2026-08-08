# Havenix

Havenix is a full-stack real estate platform built with the MERN stack. It allows users to explore properties, make enquiries, communicate with sellers/builders, manage property purchases, and manage construction projects and expenses.

## Tech Stack

### Frontend
- React.js
- Redux Toolkit
- React Router
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Socket.IO

### Other Technologies
- Docker
- Docker Compose
- Nginx
- Cloudinary
- GitHub Actions
- Docker Hub

---

##  Features

- User authentication
- Role-based access
- Property listing
- Property search and exploration
- Property enquiries
- Seller functionality
- Builder functionality
- Property purchase requests
- Project management
- Construction expense tracking
- Notifications
- Real-time chat
- Reviews
- Image uploads
- JWT authentication
- Protected routes

---

## Project Structure

```text
Havenix/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── config/
│   ├── Dockerfile
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   └── package.json
│
├── .github/
│   └── workflows/
│       └── docker.yml
│
├── docker-compose.yml
├── README.md
└── .gitignore