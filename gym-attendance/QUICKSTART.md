# Quick Start Guide - GymTrack

## 🚀 Getting Started in 3 Steps

### 1. Install Dependencies
```bash
cd gym-attendance
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Using the Application

### Dashboard (Home Page)
- View real-time statistics of your gym
- See today's attendance at a glance
- Check out members who are still in the gym

### Members Page
1. **Add a New Member**
   - Click "Add Member" button
   - Fill in member details (name, email, phone, membership type)
   - Click "Save"

2. **Mark Attendance**
   - Click "Mark Attendance" on any active member card
   - Member will be checked in automatically with current timestamp

3. **Edit/Delete Members**
   - Use "Edit" button to update member information
   - Use "Delete" button to remove a member (with confirmation)

4. **Search & Filter**
   - Use search bar to find members by name, email, or phone
   - Filter by status (All/Active/Inactive)

### Attendance Page
1. **View Attendance Records**
   - Select a date to view attendance for that day
   - See check-in and check-out times

2. **Check Out Members**
   - Click "Check Out" button for members still in the gym
   - Timestamp will be recorded automatically

3. **Export Data**
   - Click "Export CSV" to download attendance records
   - File will be saved as `attendance-YYYY-MM-DD.csv`

4. **Filter Records**
   - Use member name filter to find specific records
   - View quick statistics for the selected date

## 💡 Tips

- All data is stored in your browser's local storage
- Data persists across browser sessions
- No internet connection required after initial load
- Works on desktop, tablet, and mobile devices

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 📊 Sample Workflow

1. Add gym members with their details
2. Mark attendance when members arrive (check-in)
3. Mark check-out when members leave
4. View daily/monthly statistics on dashboard
5. Export attendance data for record-keeping

## 🎨 Features Highlights

- ✅ Real-time dashboard statistics
- ✅ Easy member management
- ✅ Quick attendance marking
- ✅ Date-based attendance viewing
- ✅ CSV export functionality
- ✅ Search and filter capabilities
- ✅ Responsive design
- ✅ Offline functionality

## 🆘 Need Help?

Check the main README.md for detailed documentation and feature descriptions.

---

**Happy Tracking! 💪**
