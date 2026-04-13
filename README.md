# WorkLab - AI Learning Platform

A full-stack application for AI-powered learning with separate frontend and backend services.

## Project Structure

```
worklab/
├── frontend/          # Next.js 14 frontend application
│   ├── app/          # App router pages
│   ├── components/   # React components
│   └── package.json
└── backend/          # FastAPI backend service
    ├── main.py       # API routes
    ├── requirements.txt
    └── services/     # Business logic
```

## Getting Started

### Prerequisites

- Node.js 18+ (for frontend)
- Python 3.10+ (for backend)
- pnpm (or npm/yarn)

### Frontend Setup

```bash
cd worklab/frontend
pnpm install
pnpm dev
```

The frontend will be available at **http://localhost:3000**

### Backend Setup

```bash
cd worklab/backend
pip install -r requirements.txt
python main.py
```

The backend will be available at **http://localhost:8000**

### API Documentation

Once the backend is running, access the interactive API docs at:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## End-to-End Testing

### Test 1: Health Check
1. Open http://localhost:3000
2. Click "Test Backend Connection" button
3. Should display backend status if running

### Test 2: API Test
1. Go to http://localhost:3000/teacher
2. Click "Test Backend API" button
3. Should display timestamp and status from backend

### Test 3: Manual API Calls

Using curl or Postman:

```bash
# Health check
curl http://localhost:8000/health

# Test endpoint
curl http://localhost:8000/api/test

# Echo endpoint
curl -X POST http://localhost:8000/api/echo \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello WorkLab"}'
```

## Available Routes

### Frontend
- `/` - Home page with health checks
- `/teacher` - Teacher dashboard
- `/learn` - Learning page

### Backend
- `GET /` - API info
- `GET /health` - Health check
- `GET /api/test` - Test endpoint
- `POST /api/echo` - Echo test endpoint

## Features

- ✅ Minimal, clean UI for testing
- ✅ Frontend-Backend communication working
- ✅ CORS enabled for cross-origin requests
- ✅ Error handling and status checking
- ✅ API documentation available
- 🚧 Student/Teacher features (coming soon)

## Development

### To run both services together:

**Terminal 1 - Frontend:**
```bash
cd worklab/frontend
pnpm dev
```

**Terminal 2 - Backend:**
```bash
cd worklab/backend
python main.py
```

### Environment Variables

Create `.env.local` in the frontend directory if needed:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Create `.env` in the backend directory if needed:

```
DATABASE_URL=postgresql://user:password@localhost/worklab
```

## Next Steps

1. ✅ Frontend and backend running
2. ✅ Basic API communication working
3. ✅ Ready for feature development
4. → Add database schema
5. → Implement authentication
6. → Build student/teacher features

## Troubleshooting

### Backend not connecting
- Ensure backend is running on http://localhost:8000
- Check browser console for CORS errors
- Verify firewall/port availability

### Frontend not loading
- Clear cache: `rm -rf worklab/frontend/.next`
- Reinstall dependencies: `pnpm install`
- Check Node.js version: `node --version`

### API errors
- Check API documentation at http://localhost:8000/docs
- View backend logs for detailed error messages
- Use curl to test endpoints directly
