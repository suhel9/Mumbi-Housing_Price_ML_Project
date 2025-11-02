'use client';

import { useState, useEffect } from 'react';
import { AttendanceRecord } from '@/types';
import { storage } from '@/lib/storage';
import { getCurrentDate } from '@/lib/utils';
import AttendanceTable from '@/components/AttendanceTable';

export default function AttendancePage() {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [selectedDate, setSelectedDate] = useState(getCurrentDate());
  const [filterMember, setFilterMember] = useState('');

  useEffect(() => {
    loadAttendance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate]);

  const loadAttendance = () => {
    const allRecords = storage.getAttendanceByDate(selectedDate);
    setRecords(allRecords);
  };

  const handleCheckOut = (record: AttendanceRecord) => {
    const updatedRecord = {
      ...record,
      checkOutTime: new Date().toISOString(),
    };
    storage.updateAttendance(record.id, updatedRecord);
    loadAttendance();
  };

  const filteredRecords = filterMember
    ? records.filter(r => r.memberName.toLowerCase().includes(filterMember.toLowerCase()))
    : records;

  const exportToCSV = () => {
    const headers = ['Member Name', 'Date', 'Check In', 'Check Out'];
    const rows = filteredRecords.map(r => [
      r.memberName,
      r.date,
      new Date(r.checkInTime).toLocaleTimeString(),
      r.checkOutTime ? new Date(r.checkOutTime).toLocaleTimeString() : 'In Progress'
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance-${selectedDate}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Attendance Records</h1>
        <p className="text-gray-600">View and manage attendance history</p>
      </div>

      <div className="bg-white rounded-lg p-6 border-2 border-gray-200 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Member</label>
            <input
              type="text"
              placeholder="Search member name..."
              value={filterMember}
              onChange={(e) => setFilterMember(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={exportToCSV}
              disabled={filteredRecords.length === 0}
              className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors font-medium disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Export CSV
            </button>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold">{filteredRecords.length}</span> records for{' '}
            <span className="font-semibold">{new Date(selectedDate).toLocaleDateString()}</span>
          </p>
        </div>

        <AttendanceTable records={filteredRecords} onCheckOut={handleCheckOut} />
      </div>

      <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-bold text-blue-900 mb-2">Quick Stats</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-blue-600">Total Check-ins</p>
            <p className="text-2xl font-bold text-blue-900">{filteredRecords.length}</p>
          </div>
          <div>
            <p className="text-sm text-blue-600">Checked Out</p>
            <p className="text-2xl font-bold text-blue-900">
              {filteredRecords.filter(r => r.checkOutTime).length}
            </p>
          </div>
          <div>
            <p className="text-sm text-blue-600">Still In Gym</p>
            <p className="text-2xl font-bold text-blue-900">
              {filteredRecords.filter(r => !r.checkOutTime).length}
            </p>
          </div>
          <div>
            <p className="text-sm text-blue-600">Unique Members</p>
            <p className="text-2xl font-bold text-blue-900">
              {new Set(filteredRecords.map(r => r.memberId)).size}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
