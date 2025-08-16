import React from 'react';

interface MetricProps {
  label: string;
  value: number;
  unit?: string;
}

const Metric: React.FC<MetricProps> = ({ label, value, unit }) => {
  return (
    <div className="p-4 flex items-center bg-white rounded-lg shadow">
      <div className="flex-shrink-0">
        <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
      <div className="ml-4">
        <dt className="text-sm font-medium text-gray-500">
          {label}
        </dt>
        <dd className="text-xl font-semibold text-gray-900">
          {value}{unit && <span className="text-sm">{unit}</span>}
        </dd>
      </div>
    </div>
  );
};

export default Metric;
