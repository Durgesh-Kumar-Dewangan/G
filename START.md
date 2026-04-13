# Quick Start Guide

## Option 1: Using Separate Terminals (Recommended)

### Terminal 1: Start Frontend
```bash
cd worklab/frontend
pnpm install  # First time only
pnpm dev
```
Wait for "✓ Ready in Xs" message
Frontend will be at: **http://localhost:3000**

### Terminal 2: Start Backend
```bash
cd worklab/backend
pip install -r requirements.txt  # First time only
python main.py
```
Wait for "Uvicorn running on" message
Backend will be at: **http://localhost:8000**

---

## Option 2: Docker (if you have Docker installed)

```bash
cd worklab
docker-compose up
```

This will start both services automatically.

---

## Testing After Start

### Quick Test Flow:
1. Open **http://localhost:3000** in your browser
2. Click **"Test Backend Connection"** button
3. You should see ✓ Backend is running message
4. Navigate to **http://localhost:3000/teacher**
5. Click **"Test Backend API"** button
6. You should see a JSON response with timestamp

### API Testing:
Visit **http://localhost:8000/docs** to see interactive API documentation and test endpoints directly.

---

## Common Issues

| Issue | Solution |
|-------|----------|
| `npm ERR! code ENOENT` | Run `pnpm install` in frontend directory |
| `ModuleNotFoundError` | Run `pip install -r requirements.txt` in backend |
| `Connection refused` | Make sure both services are running in separate terminals |
| `CORS error` | Backend should be running on port 8000 |
| `Port already in use` | Kill the process on that port and try again |

---

## What's Working

✅ Frontend loads at http://localhost:3000
✅ Backend API at http://localhost:8000
✅ Frontend-to-backend communication
✅ API documentation and testing
✅ Error handling and status checks
✅ Multiple pages (home, teacher, learn)

Ready for end-to-end testing!
