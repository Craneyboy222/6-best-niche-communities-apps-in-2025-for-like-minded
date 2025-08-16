import React from 'react';

interface TableProps {
  columns: string[];
  data: any[];
}

const Table: React.FC<TableProps> = ({ columns, data }) => (
  <table className="min-w-full bg-white">
    <thead>
      <tr>
        {columns.map((col) => (
          <th key={col} className="py-2 px-4 bg-gray-200 text-gray-600 font-bold uppercase text-sm text-left">
            {col}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {data.map((row, rowIndex) => (
        <tr key={rowIndex} className="border-b">
          {columns.map((col, colIndex) => (
            <td key={colIndex} className="py-2 px-4">
              {row[col]}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

export default Table;
