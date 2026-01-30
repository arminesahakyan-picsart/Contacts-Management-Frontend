# Contacts Management Frontend (Vanilla JS)

A clean, modern vanilla JavaScript frontend for the Contacts Management API - no frameworks, just pure HTML, CSS, and JavaScript.

## Features

- ✨ Simple and clean user interface
- 🔐 User registration and login
- ➕ Create new contacts with form validation
- 📋 Display list of all contacts
- ✏️ Edit existing contacts
- 🗑️ Delete contacts with confirmation
- 📱 Fully responsive design
- 🎨 Modern UI with smooth animations
- 🚀 No build process required - just open and run!

## Tech Stack

- **Vanilla JavaScript** - Pure ES6+ JavaScript
- **HTML5** - Semantic HTML
- **CSS3** - Modern CSS with CSS Variables and Flexbox/Grid
- **Fetch API** - For HTTP requests
- **LocalStorage** - For authentication state

## Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Backend API running on `http://localhost:3000`
- Node.js (optional, only for running the dev server)

## Installation

1. Navigate to the Frontend directory:
```bash
cd Frontend
```

2. Install the simple HTTP server (optional, for convenience):
```bash
npm install
```

## Running the Application

### Option 1: Using npm (recommended)
```bash
npm start
```
This will start a simple HTTP server on `http://localhost:8080`

### Option 2: Using Python
```bash
# Python 3
python3 -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

### Option 3: Using VS Code Live Server
- Install the "Live Server" extension
- Right-click on `index.html` and select "Open with Live Server"

### Option 4: Direct file access
- Simply open `index.html` in your browser
- Note: Some browsers may block API calls from file:// URLs due to CORS

## Project Structure

```
Frontend/
├── index.html          # Login page
├── register.html       # Registration page
├── dashboard.html      # Main dashboard
├── css/
│   └── style.css      # All styles
├── js/
│   ├── api.js         # API service layer
│   ├── auth.js        # Authentication logic
│   └── dashboard.js   # Dashboard functionality
├── package.json       # Simple HTTP server config
└── README.md
```

## Features in Detail

### Authentication
- **Login** (`index.html`) - Email and password authentication
- **Register** (`register.html`) - New user registration with name, email, and password (min 6 chars)
- **JWT Tokens** - Stored in localStorage for persistent sessions
- **Auto-redirect** - Logged-in users redirected to dashboard, logged-out users to login

### Contact Management
- **Create Contacts** - Form with name (required), email, phone, and address fields
- **View Contacts** - Beautiful card-based grid layout
- **Edit Contacts** - Click "Edit" button to modify existing contacts
- **Delete Contacts** - Remove contacts with browser confirmation dialog
- **Real-time Updates** - UI updates immediately after any action
- **Empty State** - Friendly message when no contacts exist

### User Experience
- ✨ Clean, modern design with purple gradient theme
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎯 Form validation with error messages
- 💫 Loading states for all async operations
- ⚠️ Error handling with user-friendly feedback
- 🔒 XSS protection with HTML escaping
- 🎨 Smooth animations and transitions

## API Integration

The frontend connects to the backend API at `http://localhost:3000/api`:

### Auth Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Contact Endpoints
- `GET /api/contacts` - Get all contacts
- `POST /api/contacts` - Create contact
- `PUT /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact

All authenticated requests include the JWT token in the `Authorization` header.

## Code Overview

### api.js
- API base URL configuration
- Token management (get, save, clear)
- Generic `apiFetch` wrapper with auto token injection
- Auth API methods (register, login, logout)
- Contacts API methods (CRUD operations)

### auth.js
- Login page logic
- Registration page logic
- Form submission handlers
- Error display
- Button loading states
- Auto-redirect if already authenticated

### dashboard.js
- Dashboard initialization
- Contact fetching and rendering
- Create/Edit/Delete functionality
- Form show/hide toggle
- Event listeners for all interactions
- XSS protection with HTML escaping

### style.css
- CSS Variables for theming
- Responsive grid layouts
- Modern button and form styles
- Card components
- Animations
- Mobile-first responsive design

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## Security Features

- JWT token-based authentication
- XSS prevention with HTML escaping
- CSRF protection via token validation
- Input sanitization
- Secure password requirements (min 6 characters)

## Development Tips

### Debugging
- Open browser DevTools (F12)
- Check Console for JavaScript errors
- Check Network tab for API requests
- Verify localStorage for token and user data

### Common Issues

**CORS Errors**
- Make sure backend has CORS enabled
- Backend should allow requests from your frontend URL

**API Connection Failed**
- Verify backend is running on `http://localhost:3000`
- Check console for network errors

**Not Redirecting After Login**
- Check if token is saved in localStorage
- Verify API response structure matches expected format

## Customization

### Change API URL
Edit `js/api.js`:
```javascript
const API_URL = 'http://your-backend-url.com/api';
```

### Change Colors/Theme
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #6366f1;
    --primary-hover: #4f46e5;
    /* ... other variables */
}
```

## Production Deployment

For production, simply upload these files to any web server:
- No build process required
- No dependencies to install
- Works on any static hosting (Netlify, Vercel, GitHub Pages, etc.)

Just remember to update the `API_URL` in `js/api.js` to point to your production backend.

## License

MIT

---

Built with ❤️ using Vanilla JavaScript - No frameworks needed!
