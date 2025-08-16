import React from 'react';

interface SelectProps {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const Select: React.FC<SelectProps> = ({ label, options, value, onChange }) => (
  <div className="flex flex-col mb-4">
    <label className="mb-2 font-bold text-lg text-gray-700">{label}</label>
    <select value={value} onChange={onChange} className="border py-2 px-3 text-grey-800" aria-label={label}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);

export default Select;
