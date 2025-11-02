import { Member, AttendanceRecord } from '@/types';
import { generateId, getCurrentDate, getCurrentDateTime } from './utils';

export const sampleMembers: Member[] = [
  {
    id: generateId(),
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1-555-0101',
    membershipType: 'yearly',
    joinDate: '2024-01-15',
    status: 'active',
  },
  {
    id: generateId(),
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    phone: '+1-555-0102',
    membershipType: 'monthly',
    joinDate: '2024-10-01',
    status: 'active',
  },
  {
    id: generateId(),
    name: 'Mike Johnson',
    email: 'mike.j@example.com',
    phone: '+1-555-0103',
    membershipType: 'quarterly',
    joinDate: '2024-08-20',
    status: 'active',
  },
  {
    id: generateId(),
    name: 'Sarah Williams',
    email: 'sarah.w@example.com',
    phone: '+1-555-0104',
    membershipType: 'yearly',
    joinDate: '2024-02-10',
    status: 'active',
  },
  {
    id: generateId(),
    name: 'David Brown',
    email: 'david.brown@example.com',
    phone: '+1-555-0105',
    membershipType: 'monthly',
    joinDate: '2024-09-05',
    status: 'inactive',
  },
];

export function generateSampleAttendance(members: Member[]): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const today = getCurrentDate();
  
  // Add some attendance records for today
  members.slice(0, 3).forEach((member, index) => {
    const checkInTime = new Date();
    checkInTime.setHours(8 + index, 30, 0, 0);
    
    records.push({
      id: generateId(),
      memberId: member.id,
      memberName: member.name,
      date: today,
      checkInTime: checkInTime.toISOString(),
      checkOutTime: index === 0 ? new Date(checkInTime.getTime() + 2 * 60 * 60 * 1000).toISOString() : undefined,
    });
  });

  return records;
}

export function initializeSampleData() {
  if (typeof window === 'undefined') return;
  
  const existingMembers = localStorage.getItem('gym_members');
  const existingAttendance = localStorage.getItem('gym_attendance');
  
  // Only initialize if no data exists
  if (!existingMembers) {
    localStorage.setItem('gym_members', JSON.stringify(sampleMembers));
  }
  
  if (!existingAttendance) {
    const members = existingMembers ? JSON.parse(existingMembers) : sampleMembers;
    const attendance = generateSampleAttendance(members);
    localStorage.setItem('gym_attendance', JSON.stringify(attendance));
  }
}
