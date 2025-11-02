import { Member, AttendanceRecord } from '@/types';

const MEMBERS_KEY = 'gym_members';
const ATTENDANCE_KEY = 'gym_attendance';

export const storage = {
  getMembers: (): Member[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(MEMBERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveMembers: (members: Member[]): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(MEMBERS_KEY, JSON.stringify(members));
  },

  addMember: (member: Member): void => {
    const members = storage.getMembers();
    members.push(member);
    storage.saveMembers(members);
  },

  updateMember: (id: string, updatedMember: Member): void => {
    const members = storage.getMembers();
    const index = members.findIndex(m => m.id === id);
    if (index !== -1) {
      members[index] = updatedMember;
      storage.saveMembers(members);
    }
  },

  deleteMember: (id: string): void => {
    const members = storage.getMembers();
    const filtered = members.filter(m => m.id !== id);
    storage.saveMembers(filtered);
  },

  getAttendance: (): AttendanceRecord[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(ATTENDANCE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveAttendance: (attendance: AttendanceRecord[]): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(attendance));
  },

  addAttendance: (record: AttendanceRecord): void => {
    const attendance = storage.getAttendance();
    attendance.push(record);
    storage.saveAttendance(attendance);
  },

  updateAttendance: (id: string, updatedRecord: AttendanceRecord): void => {
    const attendance = storage.getAttendance();
    const index = attendance.findIndex(a => a.id === id);
    if (index !== -1) {
      attendance[index] = updatedRecord;
      storage.saveAttendance(attendance);
    }
  },

  getTodayAttendance: (): AttendanceRecord[] => {
    const today = new Date().toISOString().split('T')[0];
    return storage.getAttendance().filter(a => a.date === today);
  },

  getAttendanceByDate: (date: string): AttendanceRecord[] => {
    return storage.getAttendance().filter(a => a.date === date);
  },

  getAttendanceByMember: (memberId: string): AttendanceRecord[] => {
    return storage.getAttendance().filter(a => a.memberId === memberId);
  },
};
