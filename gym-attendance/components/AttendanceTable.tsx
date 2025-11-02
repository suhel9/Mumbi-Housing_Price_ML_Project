import { AttendanceRecord } from '@/types';
import { formatTime } from '@/lib/utils';

interface AttendanceTableProps {
  records: AttendanceRecord[];
  onCheckOut?: (record: AttendanceRecord) => void;
}

export default function AttendanceTable({ records, onCheckOut }: AttendanceTableProps) {
  if (records.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <p className="text-gray-500">No attendance records found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full bg-white rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
              Member Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
              Date
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
              Check In
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
              Check Out
            </th>
            {onCheckOut && (
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Action
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {records.map((record) => (
            <tr key={record.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {record.memberName}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {new Date(record.date).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {formatTime(record.checkInTime)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {record.checkOutTime ? formatTime(record.checkOutTime) : (
                  <span className="text-orange-600 font-medium">In Progress</span>
                )}
              </td>
              {onCheckOut && (
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {!record.checkOutTime && (
                    <button
                      onClick={() => onCheckOut(record)}
                      className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600 transition-colors text-xs font-medium"
                    >
                      Check Out
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
