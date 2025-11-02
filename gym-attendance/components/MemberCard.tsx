import { Member } from '@/types';

interface MemberCardProps {
  member: Member;
  onEdit: (member: Member) => void;
  onDelete: (id: string) => void;
  onMarkAttendance?: (member: Member) => void;
}

export default function MemberCard({ member, onEdit, onDelete, onMarkAttendance }: MemberCardProps) {
  const membershipColors = {
    monthly: 'bg-blue-100 text-blue-800',
    quarterly: 'bg-purple-100 text-purple-800',
    yearly: 'bg-green-100 text-green-800',
  };

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
  };

  return (
    <div className="bg-white p-6 rounded-lg border-2 border-gray-200 hover:border-blue-300 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
          <p className="text-sm text-gray-600">{member.email}</p>
          <p className="text-sm text-gray-600">{member.phone}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[member.status]}`}>
          {member.status}
        </span>
      </div>
      
      <div className="mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${membershipColors[member.membershipType]}`}>
          {member.membershipType}
        </span>
        <p className="text-xs text-gray-500 mt-2">Joined: {new Date(member.joinDate).toLocaleDateString()}</p>
      </div>

      <div className="flex gap-2">
        {onMarkAttendance && member.status === 'active' && (
          <button
            onClick={() => onMarkAttendance(member)}
            className="flex-1 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm font-medium"
          >
            Mark Attendance
          </button>
        )}
        <button
          onClick={() => onEdit(member)}
          className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(member.id)}
          className="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
