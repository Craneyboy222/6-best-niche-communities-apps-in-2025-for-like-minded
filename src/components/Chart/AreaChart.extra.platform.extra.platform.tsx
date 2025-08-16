import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useEffect, useState } from 'react';

interface AreaChartData {
  date: string;
  value: number;
}

interface AreaChartProps {
  data: AreaChartData[];
  color: string;
  ariaLabel: string;
}

const CustomAreaChart: React.FC<AreaChartProps> = ({ data, color, ariaLabel }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (data && color) {
      setLoading(false);
    } else {
      setError('Data or color is missing');
    }
  }, [data, color]);

  if (loading) {
    return <div>Loading chart...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data} aria-label={ariaLabel} role="img">
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey="value" stroke={color} fill={color} />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default CustomAreaChart;
