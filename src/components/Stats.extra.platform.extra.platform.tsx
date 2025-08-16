import React from 'react';

interface StatsProps {
  stats: { label: string; value: string }[];
}

const Stats: React.FC<StatsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
      {stats.map((stat, index) => (
        <div key={index} className="px-4 py-5 bg-white shadow rounded-lg overflow-hidden sm:p-6">
          <dt className="text-sm font-medium text-gray-500 truncate">
            {stat.label}
          </dt>
          <dd className="mt-1 text-3xl font-semibold text-gray-900">
            {stat.value}
          </dd>
        </div>
      ))}
    </div>
  );
};

export default Stats;
