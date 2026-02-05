# Social Spark 🌟

A modern, interactive frontend-only social media web application built with React.js and Tailwind CSS. This project demonstrates the implementation of common social media features without a backend, using localStorage for data persistence.

## Features ✨

- 🔐 User Authentication (Frontend only)
  - Register with username, email, and password
  - Login with email and password
  - Persistent sessions using localStorage

- 🏠 Home Feed
  - View all posts in a responsive grid layout
  - Like and comment on posts
  - Real-time like/unlike updates
  - Comment section with expandable view

- 📝 Create Posts
  - Share text content
  - Upload and preview images
  - Automatic user attribution
  - Timestamp tracking

- 👤 User Profiles
  - View user information
  - Edit bio (for own profile)
  - See user's posts
  - Custom avatars using DiceBear API

- 💅 Modern UI/UX
  - Responsive design for all screen sizes
  - Clean and intuitive interface
  - Smooth animations and transitions
  - Loading states and error handling

## Tech Stack 🛠️

- React.js
- React Router
- Tailwind CSS
- Hero Icons
- Local Storage for data persistence
- DiceBear API for avatars

## Getting Started 🚀

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/social-spark.git
   cd social-spark
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

## Project Structure 📁

```
social-spark/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/         # Page components
│   ├── App.jsx        # Main application component
│   ├── main.jsx       # Application entry point
│   └── index.css      # Global styles and Tailwind imports
├── public/            # Static assets
├── index.html         # HTML template
├── package.json       # Project dependencies and scripts
└── README.md         # Project documentation
```

## Data Storage 💾

This project uses localStorage to simulate a backend database. The following data structures are used:

- `users`: Array of user objects with authentication and profile information
- `posts`: Array of post objects with content, likes, and comments
- `user`: Current logged-in user information

## Contributing 🤝

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Submit a pull request

## License 📄

This project is open source and available under the MIT License.

## Acknowledgments 🙏

- [Tailwind CSS](https://tailwindcss.com)
- [Hero Icons](https://heroicons.com)
- [DiceBear Avatars](https://dicebear.com)
- [React Router](https://reactrouter.com) 