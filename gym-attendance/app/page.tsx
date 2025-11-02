'use client';

import { useState, useEffect } from 'react';
import { storage } from '@/lib/storage';
import { DashboardStats } from '@/types';
import StatCard from '@/components/StatCard';
import AttendanceTable from '@/components/AttendanceTable';

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalMembers: 0,
    activeMembers: 0,
    todayAttendance: 0,
    monthlyAttendance: 0,
  });
  const [todayRecords, setTodayRecords] = useState<any[]>([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    const members = storage.getMembers();
    const todayAttendance = storage.getTodayAttendance();
    const allAttendance = storage.getAttendance();
    
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const monthlyAttendance = allAttendance.filter(record => {
      const recordDate = new Date(record.date);
      return recordDate.getMonth() === currentMonth && recordDate.getFullYear() === currentYear;
    });

    setStats({
      totalMembers: members.length,
      activeMembers: members.filter(m => m.status === 'active').length,
      todayAttendance: todayAttendance.length,
      monthlyAttendance: monthlyAttendance.length,
    });

    setTodayRecords(todayAttendance);
  };

  const handleCheckOut = (record: any) => {
    const updatedRecord = {
      ...record,
      checkOutTime: new Date().toISOString(),
    };
    storage.updateAttendance(record.id, updatedRecord);
    loadDashboardData();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Overview of your gym attendance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Members"
          value={stats.totalMembers}
          description="All registered members"
          color="blue"
        />
        <StatCard
          title="Active Members"
          value={stats.activeMembers}
          description="Currently active"
          color="green"
        />
        <StatCard
          title="Today's Attendance"
          value={stats.todayAttendance}
          description="Members checked in today"
          color="purple"
        />
        <StatCard
          title="Monthly Attendance"
          value={stats.monthlyAttendance}
          description="Total this month"
          color="orange"
        />
      </div>

      <div className="bg-white rounded-lg p-6 border-2 border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Today&apos;s Attendance</h2>
        <AttendanceTable records={todayRecords} onCheckOut={handleCheckOut} />
      </div>
    </div>
  );
}
