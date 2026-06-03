# BuildFlow - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Prerequisites
- **Node.js** 16+ (https://nodejs.org/)
- **npm** or **yarn**
- **MongoDB** running locally or cloud connection
- Command line / Terminal

### Step 1: Setup Backend (if not already running)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file with:
PORT=5000
MONGO_URI=mongodb://localhost:27017/buildflow
JWT_SECRET=your-secret-key-here

# Start the server
npm start

# Expected output:
# Server started on port 5000
# Database connected
```

### Step 2: Setup Frontend

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Expected output:
# VITE v8.0.1
# ➜  Local:   http://localhost:5173/
```

### Step 3: Access the Application

1. **Open browser:** http://localhost:5173
2. **Create account:** Click "Create one here"
   - Email: `your@email.com`
   - Password: `securePassword123`
3. **Create your first site:**
   - Name: `Main Construction Site`
   - Location: `New Delhi, India`
   - Budget: `1000000`
4. **Select the site** from navbar dropdown
5. **Start using BuildFlow!** 🎉

## 📚 Common Tasks

### Add Your First Worker
1. Go to **👷 Workers**
2. Fill in worker details:
   - Name: `John Doe`
   - Role: `Foreman`
   - Wage Type: `Daily`
   - Wage: `500` (₹)
3. Click **➕ Add Worker**

### Mark Attendance
1. Go to **📅 Attendance**
2. Select worker and date
3. Choose Present/Absent
4. Click **Mark Attendance**

### Create Payment
1. Go to **💰 Payments**
2. Select worker and date range
3. Amount auto-calculates ✨
4. Click **➕ Create Payment**

### Download Invoice
1. In **Payments** table
2. Click **📄 Invoice**
3. PDF downloads automatically

## 🔍 Testing

### Test with Demo Data

```bash
# Add multiple workers
1. John Doe - Foreman - Daily ₹500
2. Ram Kumar - Laborer - Daily ₹400
3. Priya Singh - Manager - Monthly ₹50000

# Mark attendance for a week
Monday-Friday: Present
Saturday: Absent

# Create payment for date range
From: 2024-01-01
To: 2024-01-07

# View payment summary
Expected: 5 days × ₹500 = ₹2500
```

## 🐛 Troubleshooting

### Error: "Cannot connect to backend"
```bash
# Check if backend is running
curl http://localhost:5000/

# If not, start backend:
cd backend && npm start
```

### Error: "Database connection failed"
```bash
# Check MongoDB connection
# Update MONGO_URI in .env
# Restart backend: npm start
```

### Error: "Payment amount is 0"
```bash
# Mark attendance first!
# Create payment for date with attendance
# Amount should auto-calculate
```

### Port Already in Use
```bash
# Change VITE port in frontend/vite.config.js
export default {
  server: {
    port: 5174  // Use different port
  }
}

# Change backend port in .env
PORT=5001
```

## 📊 Dashboard

After setup, your dashboard shows:

| Metric | Description |
|--------|-------------|
| 💰 Budget | Total site budget |
| 💸 Spent | Amount used so far |
| ✅ Remaining | Budget left |
| 📊 % Used | Percentage consumed |
| 👷 Workers | Total workers on site |
| 📦 Materials | Total materials |
| ⏳ Pending | Payments awaiting |

## 🔐 Security Tips

1. **Change default password** after first login
2. **Never share token** from localStorage
3. **Use HTTPS** in production
4. **Enable database backup** in MongoDB
5. **Set strong JWT_SECRET** in .env

## 📁 Project Structure

```
BuildFlow/
├── backend/          # Node.js + Express + MongoDB
│   ├── src/
│   ├── .env         # Configuration
│   └── package.json
│
└── frontend/        # React + Vite + Tailwind
    ├── src/
    ├── package.json
    └── vite.config.js
```

## 🚢 Production Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist/ folder
```

### Backend (Heroku/Railway)
```bash
npm start
# Set environment variables in hosting platform
```

## 📞 Support

- Check VERIFICATION_CHECKLIST.md for detailed feature list
- Read frontend/README_FRONTEND.md for usage guide
- Check backend/README.md for API documentation

## ✨ Key Features

✅ Multi-site management  
✅ Worker attendance tracking  
✅ Automated payments  
✅ Inventory management  
✅ PDF invoices  
✅ Real-time calculations  
✅ Mobile responsive  
✅ Data persistence  
✅ Secure authentication  
✅ Production ready  

## 🎓 Learning Resources

- React: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- Express.js: https://expressjs.com
- MongoDB: https://mongodb.com

## 📝 Notes

- All amounts in **Indian Rupees (₹)**
- Dates in **dd/mm/yyyy** format
- Daily wage × present days = payment
- Monthly wage = fixed payment
- Duplicate attendance prevented by backend

---

**You're all set!** 🚀

Start managing your construction operations with BuildFlow.

**Questions?** Check the documentation or contact support.

**Happy Building!** 🏗️

Version 1.0.0 | April 2026
