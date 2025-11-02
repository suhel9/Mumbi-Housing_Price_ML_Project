export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  membershipType: 'monthly' | 'quarterly' | 'yearly';
  joinDate: string;
  status: 'active' | 'inactive';
}

export interface AttendanceRecord {
  id: string;
  memberId: string;
  memberName: string;
  date: string;
  checkInTime: string;
  checkOutTime?: string;
}

export interface DashboardStats {
  totalMembers: number;
  activeMembers: number;
  todayAttendance: number;
  monthlyAttendance: number;
}
