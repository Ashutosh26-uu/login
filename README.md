# Creative Login Page

A modern React application featuring an elegant login interface with a comprehensive dashboard. Built with React 18 and featuring dark/light theme support.

## Features

### Authentication
- Gmail-only login validation
- Password strength requirements (minimum 6 characters)
- Form validation with error handling
- Secure login state management

### Dashboard
- **Profile Management**: View and edit user profile settings
- **Messages**: Inbox with message management
- **Analytics**: Project tracking with progress visualization
- **Settings**: Theme toggle, notifications, and language preferences

### UI/UX
- Dark/Light theme toggle
- Animated background elements
- Responsive design
- Modern gradient cards
- Floating shapes animation

## Tech Stack

- **React** 18.2.0
- **React DOM** 18.2.0
- **CSS3** with custom animations
- **React Scripts** 5.0.1

## Installation

```bash
npm install
```

## Usage

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## Project Structure

```
src/
├── components/
│   ├── LoginPage.js      # Login form component
│   ├── LoginPage.css     # Login page styles
│   ├── Dashboard.js      # Main dashboard component
│   └── Dashboard.css     # Dashboard styles
├── App.js               # Main application component
├── App.css             # Global styles
└── index.js            # Application entry point
```

## Login Requirements

- Email must end with `@gmail.com`
- Password must be at least 6 characters
- All fields are required

## Dashboard Sections

1. **Home**: Overview with user stats and quick navigation
2. **Profile**: User account management
3. **Messages**: Communication center
4. **Analytics**: Project progress tracking
5. **Settings**: Application preferences

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

The application uses React functional components with hooks for state management. Theme switching is implemented through CSS classes and React state.