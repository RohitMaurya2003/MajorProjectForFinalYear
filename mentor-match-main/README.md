# Mentor Connect

Mentor Connect is a full-stack web application that connects mentees with mentors for personalized guidance, chat, and career growth. Built with a React frontend and Node.js/Express backend, it supports real-time messaging, user authentication, and role-based access for mentors and mentees.

## Features

- User authentication (signup, login, logout)
- Role-based access: Mentor and Mentee
- Mentees can browse and request mentorship from mentors
- Mentors can view and manage mentorship requests
- Real-time chat between connected mentors and mentees
- Profile management with avatar upload
- Responsive and modern UI with Tailwind CSS and DaisyUI

## Tech Stack

- **Frontend:** React, Vite, Zustand, React Router, Tailwind CSS, DaisyUI, Framer Motion, Lucide Icons
- **Backend:** Node.js, Express, MongoDB, Mongoose, Socket.io, Cloudinary (for image uploads)
- **Authentication:** JWT, Cookies
- **Real-time:** Socket.io

## Project Structure

```
Mentor-connect-main/
  backend/
    src/
      controllers/
      lib/
      middleware/
      models/
      routes/
      seeds/
      index.js
    package.json
    .env
  frontend/
    src/
      components/
      pages/
      store/
      lib/
      App.jsx
      main.jsx
      index.css
    public/
    package.json
    tailwind.config.js
    vite.config.js
    index.html
  README.md
  package.json
  .gitignore
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB instance (local or cloud)
- Cloudinary account (for image uploads)

### Setup

1. **Clone the repository:**
   ```sh
   git clone <repo-url>
   cd Mentor-connect-main
   ```

2. **Backend setup:**
   - Create a `.env` file in `backend/` with the following variables:
     ```
     PORT=5001
     MONGODB_URI=your_mongodb_uri
     JWT_SECRET=your_jwt_secret
     CLOUDINARY_CLOUD_NAME=your_cloud_name
     CLOUDINARY_API_KEY=your_api_key
     CLOUDINARY_API_SECRET=your_api_secret
     ```
   - Install dependencies:
     ```sh
     cd backend
     npm install
     ```

3. **Frontend setup:**
   - Install dependencies:
     ```sh
     cd ../frontend
     npm install
     ```

4. **Run the app:**
   - In the project root, run:
     ```sh
     npm run build
     npm start
     ```
   - Or run backend and frontend separately for development:
     ```sh
     # In backend/
     npm run dev
     # In frontend/
     npm run dev
     ```

5. **Access the app:**
   - Frontend: [http://localhost:5173](http://localhost:5173)
   - Backend API: [http://localhost:5001/api](http://localhost:5001/api)

## License

This project is licensed under the
