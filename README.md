# RetailHub Employee Preferences

A user preferences page for a retail employee portal built with **Webix UI Framework** and **Django REST API**.

## 🛒 Overview

This application allows retail store employees to customize their portal experience through four preference categories:

- **Account Settings**: Username, email, password, store location
- **Notification Settings**: Email/push notifications, inventory alerts, shift reminders
- **Theme Settings**: Color scheme, font size, layout density
- **Privacy Settings**: Profile visibility, online status, data sharing

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Modern web browser

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The API will be available at `http://localhost:8000/api/`

### Frontend Setup

Simply open `frontend/index.html` in a browser, or serve it:

```bash
cd frontend
python -m http.server 3000
```

Then visit `http://localhost:3000`

## 📁 Project Structure

```
jahanai/
├── backend/
│   ├── retailhub/          # Django project settings
│   ├── preferences/        # Preferences app (models, views, tests)
│   ├── requirements.txt
│   └── manage.py
├── frontend/
│   ├── index.html          # Main entry point
│   ├── css/styles.css      # Custom styles
│   ├── js/
│   │   ├── api.js          # API service
│   │   ├── app.js          # Main application
│   │   └── components/     # UI components
│   └── tests/              # Frontend tests
└── README.md
```

## ✨ Features

### Responsive Design
- Desktop, tablet, and mobile layouts
- Collapsible sidebar on mobile
- Touch-friendly controls

### Validation
- Client-side validation with Webix rules
- Server-side validation with Django serializers
- Real-time feedback on form fields

### Accessibility
- ARIA labels and roles
- Keyboard navigation (Tab, Arrow keys, Ctrl+S)
- Screen reader announcements
- Skip-to-content link
- Sufficient color contrast

### Retail Context
- Store location selection
- Low stock alerts
- Shift reminders
- Sales target notifications

## 🧪 Testing

### Backend Tests
```bash
cd backend
python manage.py test
```

### Frontend Tests
Open `frontend/tests/test-runner.html` in a browser.

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/preferences/` | Get user preferences |
| PUT | `/api/preferences/` | Update preferences |
| POST | `/api/change-password/` | Change password |

## 🎨 Theme Options

- **Light**: Clean, bright interface
- **Dark**: Reduced eye strain
- **Retail Blue**: Brand-colored theme

## 📱 Responsive Breakpoints

- Desktop: > 768px (full sidebar)
- Mobile: ≤ 768px (icon-only sidebar)

## 🔐 Privacy Features

- Profile visibility controls
- Online status toggle
- Data sharing opt-in
- Data download (GDPR compliance)
- Account deletion option

## 🛠️ Technologies

- **Frontend**: Webix UI Framework, Vanilla JavaScript
- **Backend**: Django, Django REST Framework
- **Database**: SQLite (development)
- **Styling**: Custom CSS with CSS Variables

## 📝 Discussion Points

### User Acceptance
- A/B testing for UI variations
- User feedback surveys
- Analytics on feature usage
- Beta testing with select employees

### Backend Integration
- JWT authentication
- User model integration
- Database migrations
- API rate limiting

### Deployment
- Docker containerization
- CI/CD pipeline (GitHub Actions)
- Environment configuration
- CDN for static assets

### Testing Strategy
- Unit tests (Django TestCase, Jest)
- Integration tests (API endpoints)
- E2E tests (Cypress/Playwright)
- Accessibility audits (axe-core)

