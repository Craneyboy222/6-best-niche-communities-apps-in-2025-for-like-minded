import React from 'react';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, checked, onChange }) => (
  <div className="flex items-center mb-4">
    <input type="checkbox" checked={checked} onChange={onChange} className="mr-2" aria-label={label} />
    <label className="text-lg text-gray-700">{label}</label>
  </div>
);

export default Checkbox;
