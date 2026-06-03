# BuildFlow Frontend - Construction Management System

A complete React-based frontend for the BuildFlow construction management system. Manage sites, inventory, workers, attendance, and payments seamlessly.

## 🚀 Features

### 🏗️ **Sites Management**
- Create multiple construction sites
- Track site budget and spending
- Switch between sites easily
- Edit and delete site information
- Site-specific data isolation

### 👷 **Worker Management**
- Add workers with name, phone, role, and skill
- Support for daily and monthly wage types
- Edit worker details
- Delete workers
- View all workers per site

### 📅 **Attendance Tracking**
- Mark daily attendance (Present/Absent)
- Prevent duplicate entries for same day
- Generate worker summary reports
- Calculate working days and wages
- Date range filtering

### 💰 **Payment System**
- Create payments with automatic calculations
- Auto-calculate from attendance records
- Mark payments as paid
- Download invoices as PDF
- View payment history and status
- Payment summary dashboard

### 📦 **Inventory Management**
- Add materials with pricing
- Track material usage and stock
- Low stock alerts
- Auto-merge duplicate materials
- Formatted pricing display
- Material supplier tracking

### 📊 **Dashboard**
- Budget overview (Total, Spent, Remaining, %)
- Worker and material statistics
- Pending payments count
- Low stock alerts
- Quick restock links

### 🔐 **Authentication**
- User registration
- Secure login
- Token-based authentication
- Session persistence

## 📋 Tech Stack

- **React 19** - UI Framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **DaisyUI** - Component library
- **Axios** - HTTP client
- **React Router** - Navigation
- **React Hot Toast** - Notifications

## 🛠️ Installation

### Prerequisites
- Node.js 16+
- npm or yarn
- Backend running on http://localhost:5000

### Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

## 📖 Usage Guide

### 1. **Getting Started**

1. **Register a new account** (or use test credentials)
   - Click "Create one here" on login page
   - Enter email and password (min 6 chars)
   - Account created successfully

2. **Login** to your account

3. **Create your first site**
   - Click "🏗 Sites" in navbar
   - Fill in site name, location, and budget
   - Click "Create Site"

4. **Select active site**
   - Choose site from dropdown in navbar
   - You'll see the site badge (📍 Site Name)

### 2. **Add Workers**

1. Go to **Workers** section
2. Fill in worker details:
   - Full Name (required)
   - Phone Number (optional)
   - Role - e.g., "Foreman", "Laborer" (required)
   - Skill (optional)
   - Wage Type - Daily or Monthly
   - Wage Amount (required)
3. Click "➕ Add Worker"
4. View all workers in the table below

**Edit/Delete Workers:**
- Click "Edit" to modify details
- Click "Delete" to remove worker

### 3. **Mark Attendance**

1. Go to **Attendance** section
2. **Mark Daily Attendance:**
   - Select worker
   - Select date
   - Choose status (Present/Absent)
   - Click "Mark Attendance"

3. **Generate Worker Summary:**
   - Select worker
   - Select date range (from and to)
   - Click "Generate Summary"
   - View present/absent days and calculated wage

### 4. **Manage Inventory**

1. Go to **Inventory** section
2. **Add Material:**
   - Material name
   - Quantity
   - Unit (kg, m³, L, etc.)
   - Price per unit
   - Supplier (optional)
   - Click "Add Material"

3. **Use Material:**
   - Select material from dropdown
   - Enter quantity to use
   - Click "Use Material"
   - Stock will decrease automatically

**Alerts:**
- Materials with < 5 units show yellow badge
- Low stock summary at bottom shows count

### 5. **Create & Manage Payments**

1. Go to **Payments** section
2. **Create Payment:**
   - Select worker
   - Select date range (from/to)
   - Click "Create Payment"
   - Amount calculated from attendance automatically

3. **Mark as Paid:**
   - Pending payments show "Pay" button
   - Click to mark as paid
   - Status changes to "✅ Paid"

4. **Download Invoice:**
   - Click "📄 Invoice" for any payment
   - PDF invoice downloaded
   - Contains worker details, period, and amount

**Payment Summary:**
- Total payments count
- Total amount (₹)
- Paid amount and count
- Pending amount and count
- Paid percentage

### 6. **Dashboard Overview**

The dashboard shows:
- **Budget Tracking** - Total budget, spent, remaining, %
- **Statistics** - Workers, materials, pending payments
- **Low Stock Alerts** - Restock links for low items
- **Performance Metrics** - Quick overview of site health

## 📱 Responsive Design

- **Mobile (320px+)** - Single column, stacked forms
- **Tablet (768px+)** - Two columns, organized layout
- **Desktop (1024px+)** - Multi-column, full-featured view

## 🔄 Data Flow

```
Login/Register
    ↓
Create Site → Store siteId in localStorage
    ↓
Select Active Site
    ↓
Dashboard → All modules use siteId
    ├── Workers (add/edit/delete per site)
    ├── Attendance (mark & track per site)
    ├── Inventory (manage per site)
    └── Payments (create & track per site)
```

## 🎯 Key Workflows

### Workflow 1: Pay a Worker
1. Mark attendance for worker (several days)
2. Go to Payments → Create Payment → Select date range
3. Amount auto-calculated from attendance
4. Click "Pay" to mark as paid
5. Download invoice PDF

### Workflow 2: Track Inventory
1. Go to Inventory → Add Material
2. Track usage via "Use Material"
3. Monitor low stock in Dashboard
4. Restock when needed

### Workflow 3: Site Comparison
1. Create multiple sites
2. Click site selector in navbar
3. All data reloads for that site
4. Compare metrics across sites

## 💾 Data Storage

- **Token** - localStorage (for auth)
- **Active Site ID** - localStorage (for site selection)
- **User Data** - Backend (MongoDB)

**Note:** Clearing localStorage will require re-login and site selection.

## 🐛 Troubleshooting

### "Please select a site first"
- Go to navbar and select a site from dropdown
- Or click "🏗 Sites" and create/select a site

### Payment amount not calculating
- Ensure worker has attendance marked for selected date range
- Check worker wage type (daily/monthly)
- For daily: amount = present days × wage
- For monthly: amount = fixed wage

### Invoice download failing
- Ensure backend is running
- Check browser console for errors
- Try different payment

### Attendance duplicate error
- Already marked for that day
- Try different date
- View recent records to confirm

## 📞 Support

For issues or feature requests, contact the development team.

## 📄 License

This project is part of the BuildFlow construction management system.

---

**Last Updated:** April 2026
**Version:** 1.0.0
**Status:** Production Ready ✅
