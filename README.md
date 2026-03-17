# QloudLynk Backend

Professional Node.js + MongoDB backend for QloudLynk SaaS agency portfolio.

## 📦 Setup

### 1. Install Dependencies

```bash
cd Backend
npm install
```

### 2. Environment Configuration

Copy `.env.example` to `.env` and update with your settings:

```bash
cp .env.example .env
```

**Required Environment Variables:**
- `MONGODB_URI` - MongoDB connection string
- `CORS_ORIGIN` - Frontend URL (e.g., http://localhost:5173)
- `SMTP_USER` & `SMTP_PASS` - Email credentials
- `JWT_SECRET` - Secret key for JWT tokens

### 3. MongoDB Setup

**Local MongoDB:**
```bash
# Ensure MongoDB is running
mongod
```

**MongoDB Atlas (Cloud):**
- Create account at mongodb.com
- Update `MONGODB_URI` in `.env` with your connection string

## 🚀 Running the Server

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

Server runs on `http://localhost:5000`

## 📡 API Endpoints

### Contact Form
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts (admin)
- `GET /api/contact/:id` - Get contact by ID
- `PATCH /api/contact/:id/status` - Update contact status
- `DELETE /api/contact/:id` - Delete contact

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get service by ID
- `POST /api/services` - Create service (admin)
- `PUT /api/services/:id` - Update service (admin)
- `DELETE /api/services/:id` - Delete service (admin)

### Portfolio
- `GET /api/portfolio` - Get all projects (with filters)
- `GET /api/portfolio/:id` - Get project by ID
- `POST /api/portfolio` - Create project (admin)
- `PUT /api/portfolio/:id` - Update project (admin)
- `DELETE /api/portfolio/:id` - Delete project (admin)

### Careers
- `GET /api/careers` - Get all openings
- `GET /api/careers/:id` - Get opening by ID
- `POST /api/careers` - Create opening (admin)
- `PUT /api/careers/:id` - Update opening (admin)
- `DELETE /api/careers/:id` - Delete opening (admin)
- `POST /api/careers/:careerId/apply` - Apply for position
- `GET /api/careers/:careerId/applicants` - Get applicants (admin)

## 📁 Project Structure

```
Backend/
├── config/
│   ├── database.js      # MongoDB connection
│   └── email.js         # Email configuration
├── controllers/
│   ├── contactController.js
│   ├── serviceController.js
│   ├── portfolioController.js
│   └── careerController.js
├── models/
│   ├── Contact.js
│   ├── Service.js
│   ├── Portfolio.js
│   └── Career.js
├── routes/
│   ├── contactRoutes.js
│   ├── serviceRoutes.js
│   ├── portfolioRoutes.js
│   └── careerRoutes.js
├── middleware/
│   ├── errorHandler.js
│   └── cors.js
├── utils/
│   └── validators.js
├── index.js            # Main server file
├── package.json
└── .env.example
```

## 🔐 Security Features

- CORS enabled for frontend only
- Input validation with Joi
- MongoDB injection prevention (Mongoose)
- Secure email sending
- Error handling middleware

## 📝 Example Requests

### Submit Contact Form
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "company": "Acme Corp",
    "service": "web-app-dev",
    "message": "Interested in web app development services"
  }'
```

### Get All Services
```bash
curl http://localhost:5000/api/services
```

### Apply for Job
```bash
curl -X POST http://localhost:5000/api/careers/sr-react-engineer/apply \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Developer",
    "email": "jane@example.com",
    "phone": "+1234567890",
    "resume": "https://example.com/resume.pdf",
    "coverLetter": "I am interested in this position..."
  }'
```

## 🛠️ Next Steps

1. **Authentication** - Add JWT authentication middleware for admin routes
2. **File Uploads** - Implement file upload for resumes using Multer
3. **Database Seeding** - Create seed script to populate initial data
4. **Caching** - Add Redis for caching frequently accessed data
5. **Rate Limiting** - Implement rate limiting on public endpoints
6. **Logging** - Add Winston for centralized logging
7. **Testing** - Add Jest for unit and integration tests

## ⚙️ Frontend Configuration

Update `Frontend/src/api/axios.js`:
```javascript
import.meta.env.VITE_API_URL = 'http://localhost:5000'
```

In `.env.local` (Frontend):
```
VITE_API_URL=http://localhost:5000
```

## 📞 Support

For issues or questions, check the MongoDB and Express documentation.
