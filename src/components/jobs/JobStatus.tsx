import React from 'react';

interface JobStatusProps {
  status: string;
}

const JobStatus: React.FC<JobStatusProps> = ({ status }) => {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'applied':
        return 'bg-blue-500';
      case 'interview':
        return 'bg-yellow-500';
      case 'offer':
        return 'bg-green-500';
      case 'rejected':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <span className={`inline-block px-2 py-1 text-white text-xs font-semibold rounded-full ${getStatusColor(status)}`}>
      {status}
    </span>
  );
};

export default JobStatus;