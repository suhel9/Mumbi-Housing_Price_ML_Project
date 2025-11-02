# GymTrack - Complete Usage Guide

## 🎬 Getting Started

### First Time Setup

1. **Navigate to the project directory**
   ```bash
   cd gym-attendance
   ```

2. **Install dependencies** (if not already done)
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Go to [http://localhost:3000](http://localhost:3000)
   - You'll see the Dashboard page

## 📖 Page-by-Page Guide

### 1. Dashboard (Home Page)

**URL**: `/` or `http://localhost:3000`

**What You'll See**:
- Four statistics cards at the top:
  - **Total Members**: Count of all registered members
  - **Active Members**: Count of members with "active" status
  - **Today's Attendance**: Number of check-ins today
  - **Monthly Attendance**: Total check-ins this month

- **Today's Attendance Table**: Shows all members who checked in today
  - Member Name
  - Date
  - Check-in Time
  - Check-out Time (or "In Progress" if still in gym)
  - Check Out button (for members still in gym)

**Actions You Can Take**:
- Click "Check Out" to mark when a member leaves
- View real-time attendance status
- Navigate to other pages using the top menu

---

### 2. Members Page

**URL**: `/members` or click "Members" in navigation

**What You'll See**:
- Search bar to find members
- Status filter dropdown (All/Active/Inactive)
- "Add Member" button (top right)
- Grid of member cards showing:
  - Member name, email, phone
  - Status badge (Active/Inactive)
  - Membership type badge (Monthly/Quarterly/Yearly)
  - Join date
  - Action buttons (Mark Attendance, Edit, Delete)

#### Adding a New Member

1. Click the **"Add Member"** button
2. Fill in the form:
   - **Name**: Member's full name (required)
   - **Email**: Valid email address (required)
   - **Phone**: Contact number (required)
   - **Membership Type**: Choose from dropdown
     - Monthly
     - Quarterly
     - Yearly
   - **Join Date**: Select date (defaults to today)
   - **Status**: Choose Active or Inactive
3. Click **"Save"** to add the member
4. Click **"Cancel"** to close without saving

#### Editing a Member

1. Find the member card
2. Click the **"Edit"** button
3. Modify any fields in the form
4. Click **"Save"** to update
5. Click **"Cancel"** to discard changes

#### Deleting a Member

1. Find the member card
2. Click the **"Delete"** button
3. Confirm the deletion in the popup
4. Member will be permanently removed

#### Marking Attendance

1. Find an **active** member's card
2. Click the **"Mark Attendance"** button
3. Member will be checked in with current timestamp
4. You'll see a confirmation message
5. If member is already checked in today, you'll get a warning

#### Searching Members

- Type in the search bar to filter by:
  - Name (case-insensitive)
  - Email
  - Phone number
- Results update in real-time as you type

#### Filtering by Status

- Use the dropdown to show:
  - **All Status**: Shows all members
  - **Active**: Shows only active members
  - **Inactive**: Shows only inactive members

---

### 3. Attendance Page

**URL**: `/attendance` or click "Attendance" in navigation

**What You'll See**:
- Date selector (defaults to today)
- Member name filter
- "Export CSV" button
- Attendance table with all records for selected date
- Quick statistics panel at the bottom

#### Viewing Attendance by Date

1. Click the **date input field**
2. Select a date from the calendar
3. Table updates to show that day's attendance
4. Statistics update automatically

#### Filtering by Member Name

1. Type in the "Filter by Member" field
2. Table filters to show only matching names
3. Clear the field to see all records

#### Checking Out Members

1. Find a member with "In Progress" status
2. Click the **"Check Out"** button
3. Current time is recorded as check-out time
4. Status changes from "In Progress" to actual time

#### Exporting to CSV

1. Select the date you want to export
2. (Optional) Filter by member name
3. Click **"Export CSV"** button
4. File downloads as `attendance-YYYY-MM-DD.csv`
5. Open in Excel, Google Sheets, or any spreadsheet app

**CSV Format**:
```
Member Name,Date,Check In,Check Out
John Doe,2024-11-02,08:30 AM,10:45 AM
Jane Smith,2024-11-02,09:15 AM,In Progress
```

#### Understanding Quick Stats

The statistics panel shows:
- **Total Check-ins**: Number of attendance records for the date
- **Checked Out**: Members who have completed their session
- **Still In Gym**: Members currently in the gym (no check-out time)
- **Unique Members**: Count of different members (some may check in multiple times)

---

## 🎯 Common Workflows

### Daily Morning Routine

1. Open the Dashboard
2. Check yesterday's attendance (if needed)
3. Navigate to Members page
4. As members arrive, click "Mark Attendance" on their cards
5. Or use the Attendance page to manually add records

### End of Day Routine

1. Go to Dashboard
2. Check "Today's Attendance" table
3. Click "Check Out" for any members still showing "In Progress"
4. Navigate to Attendance page
5. Export today's data to CSV for records

### Weekly Review

1. Go to Attendance page
2. Select different dates throughout the week
3. Review attendance patterns
4. Export each day's data if needed
5. Check Dashboard for monthly statistics

### Member Management

1. Go to Members page
2. Review all members
3. Update status (Active/Inactive) as needed
4. Add new members who join
5. Remove members who cancel (after exporting their history)

---

## 💡 Tips & Best Practices

### Data Management

- **Regular Exports**: Export attendance data weekly for backup
- **Member Status**: Update inactive members promptly to keep data clean
- **Search Function**: Use search instead of scrolling through many members
- **Date Selection**: Use keyboard to type dates quickly (YYYY-MM-DD format)

### Attendance Tracking

- **Check-in Immediately**: Mark attendance as members arrive
- **Check-out Reminder**: Set a reminder to check out members at closing time
- **Verify Records**: Review today's attendance before closing
- **Handle Errors**: If you mark wrong attendance, you can't delete it (future feature)

### Member Information

- **Accurate Contact Info**: Ensure email and phone are correct
- **Membership Types**: Use consistent types for reporting
- **Join Dates**: Record actual join date for membership tracking
- **Status Updates**: Mark members inactive instead of deleting (preserves history)

### Browser Considerations

- **Local Storage**: Data is stored in your browser
- **Different Browsers**: Data won't sync between Chrome, Firefox, etc.
- **Private/Incognito**: Data will be lost when you close the window
- **Clear Cache**: Don't clear browser data or you'll lose all records
- **Backup**: Export data regularly as there's no cloud backup

---

## 🔧 Troubleshooting

### Problem: Members not showing up

**Solution**: 
- Check the status filter (might be set to Active/Inactive)
- Clear the search field
- Refresh the page

### Problem: Can't mark attendance

**Solution**:
- Ensure member status is "Active"
- Check if member already checked in today
- Refresh the page and try again

### Problem: Export button disabled

**Solution**:
- Ensure there are attendance records for the selected date
- Check if date filter is applied correctly

### Problem: Data disappeared

**Solution**:
- Check if you're using the same browser
- Ensure you didn't clear browser cache/data
- Check if you're in private/incognito mode
- Unfortunately, if data is lost, it cannot be recovered (no cloud backup)

### Problem: Page not loading

**Solution**:
- Ensure development server is running (`npm run dev`)
- Check console for errors (F12 in browser)
- Try refreshing the page (Ctrl+R or Cmd+R)
- Restart the development server

---

## 🎨 Understanding the Interface

### Color Coding

**Membership Types**:
- 🔵 **Blue**: Monthly membership
- 🟣 **Purple**: Quarterly membership
- 🟢 **Green**: Yearly membership

**Status**:
- 🟢 **Green**: Active member
- ⚫ **Gray**: Inactive member

**Attendance Status**:
- 🟠 **Orange**: "In Progress" (still in gym)
- ⚫ **Black**: Completed (checked out)

### Navigation

- **GymTrack Logo**: Click to return to Dashboard
- **Dashboard**: Home page with statistics
- **Members**: Member management page
- **Attendance**: Attendance records page

### Buttons

- **Blue buttons**: Primary actions (Save, Edit, Add)
- **Green buttons**: Positive actions (Mark Attendance, Export)
- **Red buttons**: Destructive actions (Delete)
- **Orange buttons**: Status change (Check Out)
- **Gray buttons**: Cancel/Secondary actions

---

## 📱 Mobile Usage

The application is fully responsive and works on mobile devices:

- **Navigation**: Hamburger menu on small screens
- **Cards**: Stack vertically on mobile
- **Forms**: Full-screen modals on mobile
- **Tables**: Horizontal scroll on small screens
- **Buttons**: Touch-friendly size

---

## 🚀 Advanced Usage

### Keyboard Shortcuts

- **Tab**: Navigate between form fields
- **Enter**: Submit forms
- **Escape**: Close modals (when implemented)
- **Ctrl/Cmd + F**: Browser search (works on tables)

### Browser DevTools

- **F12**: Open developer tools
- **Application Tab**: View Local Storage data
- **Console**: Check for errors
- **Network Tab**: Monitor requests (none in this app)

### Data Structure in Local Storage

You can view/edit data directly in browser DevTools:

1. Open DevTools (F12)
2. Go to "Application" tab
3. Expand "Local Storage"
4. Click on your domain
5. See keys: `gym_members` and `gym_attendance`

**Warning**: Editing directly can corrupt data!

---

## 📊 Reporting & Analytics

### Available Metrics

- Total members (all time)
- Active vs Inactive members
- Daily attendance count
- Monthly attendance count
- Check-in/Check-out times
- Member attendance history

### Creating Reports

1. Export CSV files for different dates
2. Open in Excel or Google Sheets
3. Create pivot tables and charts
4. Analyze attendance patterns
5. Identify peak hours
6. Track member engagement

---

## 🎓 Learning Resources

If you want to understand or modify the code:

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **TypeScript Docs**: https://www.typescriptlang.org/docs
- **Tailwind CSS Docs**: https://tailwindcss.com/docs

---

## 📞 Support

For issues or questions:
1. Check this guide first
2. Review the README.md
3. Check the PROJECT_SUMMARY.md
4. Open an issue in the repository

---

**Happy Tracking! 💪🏋️‍♀️**
