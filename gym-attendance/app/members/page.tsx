'use client';

import { useState, useEffect } from 'react';
import { Member, AttendanceRecord } from '@/types';
import { storage } from '@/lib/storage';
import { generateId, getCurrentDate, getCurrentDateTime } from '@/lib/utils';
import MemberCard from '@/components/MemberCard';
import MemberForm from '@/components/MemberForm';

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | undefined>();
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');

  useEffect(() => {
    loadMembers();
  }, []);

  useEffect(() => {
    filterMembers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [members, searchTerm, filterStatus]);

  const loadMembers = () => {
    const loadedMembers = storage.getMembers();
    setMembers(loadedMembers);
  };

  const filterMembers = () => {
    let filtered = members;

    if (filterStatus !== 'all') {
      filtered = filtered.filter(m => m.status === filterStatus);
    }

    if (searchTerm) {
      filtered = filtered.filter(m =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.phone.includes(searchTerm)
      );
    }

    setFilteredMembers(filtered);
  };

  const handleSave = (member: Member) => {
    if (editingMember) {
      storage.updateMember(member.id, member);
    } else {
      storage.addMember(member);
    }
    loadMembers();
    setShowForm(false);
    setEditingMember(undefined);
  };

  const handleEdit = (member: Member) => {
    setEditingMember(member);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this member?')) {
      storage.deleteMember(id);
      loadMembers();
    }
  };

  const handleMarkAttendance = (member: Member) => {
    const todayAttendance = storage.getTodayAttendance();
    const existingRecord = todayAttendance.find(a => a.memberId === member.id && !a.checkOutTime);

    if (existingRecord) {
      alert('This member is already checked in today!');
      return;
    }

    const record: AttendanceRecord = {
      id: generateId(),
      memberId: member.id,
      memberName: member.name,
      date: getCurrentDate(),
      checkInTime: getCurrentDateTime(),
    };

    storage.addAttendance(record);
    alert(`${member.name} checked in successfully!`);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingMember(undefined);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Members</h1>
            <p className="text-gray-600">Manage your gym members</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors font-medium"
          >
            Add Member
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {filteredMembers.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border-2 border-gray-200">
          <p className="text-gray-500 text-lg">No members found</p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 text-blue-500 hover:text-blue-600 font-medium"
          >
            Add your first member
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onMarkAttendance={handleMarkAttendance}
            />
          ))}
        </div>
      )}

      {showForm && (
        <MemberForm
          member={editingMember}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}
