# RetailHub - Customer Portal

A user preferences management portal for retail customers built with Django REST Framework and Webix UI.

## Features

- **Account Settings** - Manage personal information, shopping preferences, and delivery options
- **Notification Settings** - Configure email and push notification preferences
- **Theme Settings** - Customize appearance with multiple themes, fonts, and layout options
- **JWT Authentication** - Secure login/registration with token-based auth

## Tech Stack

**Backend**

- Python 3.9+
- Django 4.2
- Django REST Framework
- SimpleJWT for authentication
- SQLite (development) / PostgreSQL (production)

**Frontend**

- Webix UI Framework
- Vanilla JavaScript
- CSS3 with CSS Variables for theming

## Project Structure

```
├── backend/
│   ├── accounts/          # User, preferences, notifications, theme models
│   ├── retailhub/         # Django project settings
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── css/               # Global styles
│   ├── js/
│   │   ├── components/    # UI components (header, sidebar, account, etc.)
│   │   ├── services/      # API service
│   │   └── app.js         # Main application
│   └── index.html
├── .env.example           # Backend environment variables template
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.9 or higher
- pip (Python package manager)

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:

   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Create a `.env` file in the project root (copy from `.env.example`):

   ```bash
   cp ../.env.example ../.env
   ```

5. Run migrations:

   ```bash
   python manage.py migrate
   ```

6. Start the development server:
   ```bash
   python manage.py runserver
   ```

The API will be available at `http://localhost:8000/api/`

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Create the config file:

   ```bash
   cp js/config.example.js js/config.js
   ```

3. Open the `frontend` folder in your preferred web server:

   - VS Code Live Server extension
   - Python: `python -m http.server 5500`
   - Any static file server

4. Open `http://localhost:5500` in your browser

## API Endpoints

| Method  | Endpoint                   | Description                |
| ------- | -------------------------- | -------------------------- |
| POST    | `/api/auth/login/`         | User login                 |
| POST    | `/api/auth/register/`      | User registration          |
| POST    | `/api/auth/refresh/`       | Refresh JWT token          |
| GET/PUT | `/api/user/profile/`       | User profile & preferences |
| GET/PUT | `/api/user/notifications/` | Notification settings      |
| GET/PUT | `/api/user/theme/`         | Theme settings             |

## Configuration

### Backend Environment Variables (.env)

| Variable                          | Description            | Default                        |
| --------------------------------- | ---------------------- | ------------------------------ |
| `DJANGO_SECRET_KEY`               | Django secret key      | Dev key (change in production) |
| `DJANGO_DEBUG`                    | Debug mode             | `True`                         |
| `DJANGO_ALLOWED_HOSTS`            | Allowed hosts          | `localhost,127.0.0.1`          |
| `CORS_ALLOWED_ORIGINS`            | CORS origins           | `http://localhost:5500`        |
| `JWT_ACCESS_TOKEN_LIFETIME_HOURS` | Access token lifetime  | `1`                            |
| `JWT_REFRESH_TOKEN_LIFETIME_DAYS` | Refresh token lifetime | `7`                            |

### Frontend Configuration (js/config.js)

| Variable       | Description     | Default                     |
| -------------- | --------------- | --------------------------- |
| `API_BASE_URL` | Backend API URL | `http://localhost:8000/api` |

## Available Themes

- **Light** - Default light theme
- **Dark** - Dark mode
- **Ocean** - Blue-tinted light theme
- **Midnight** - Deep dark theme

## License

MIT
