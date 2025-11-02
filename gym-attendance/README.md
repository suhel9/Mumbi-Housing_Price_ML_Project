# GymTrack - Gym Member Attendance Management System

A modern, responsive web application for managing gym member attendance built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Dashboard**: Real-time overview of attendance statistics
  - Total members count
  - Active members count
  - Today's attendance
  - Monthly attendance summary
  - Live attendance table with check-in/check-out status

- **Member Management**: Complete CRUD operations for gym members
  - Add new members with details (name, email, phone, membership type)
  - Edit existing member information
  - Delete members
  - Filter members by status (active/inactive)
  - Search members by name, email, or phone
  - Quick attendance marking from member cards

- **Attendance Tracking**: Comprehensive attendance management
  - Mark check-in with automatic timestamp
  - Mark check-out for members
  - View attendance by date
  - Filter attendance records by member name
  - Export attendance data to CSV
  - Quick statistics (total check-ins, checked out, still in gym, unique members)

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data Storage**: Browser Local Storage (client-side)
- **State Management**: React Hooks

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd gym-attendance
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
gym-attendance/
├── app/                    # Next.js app directory
│   ├── attendance/        # Attendance page
│   ├── members/           # Members page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Dashboard page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── AttendanceTable.tsx
│   ├── MemberCard.tsx
│   ├── MemberForm.tsx
│   ├── Navigation.tsx
│   └── StatCard.tsx
├── lib/                   # Utility functions
│   ├── storage.ts         # Local storage operations
│   └── utils.ts           # Helper functions
├── types/                 # TypeScript type definitions
│   └── index.ts
└── public/               # Static assets
```

## Data Models

### Member
- ID (unique identifier)
- Name
- Email
- Phone
- Membership Type (monthly/quarterly/yearly)
- Join Date
- Status (active/inactive)

### Attendance Record
- ID (unique identifier)
- Member ID
- Member Name
- Date
- Check-in Time
- Check-out Time (optional)

## Features in Detail

### Local Storage
All data is stored in the browser's local storage, making the application work offline and without requiring a backend server. Data persists across browser sessions.

### Responsive Design
The application is fully responsive and works seamlessly on:
- Desktop computers
- Tablets
- Mobile phones

### User-Friendly Interface
- Clean, modern design with Tailwind CSS
- Intuitive navigation
- Color-coded status indicators
- Real-time updates
- Confirmation dialogs for destructive actions

## Future Enhancements

Potential features for future versions:
- Backend API integration
- User authentication
- Member photos
- Payment tracking
- Workout plans
- Reports and analytics
- Email notifications
- Mobile app version

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or contributions, please open an issue in the project repository.
