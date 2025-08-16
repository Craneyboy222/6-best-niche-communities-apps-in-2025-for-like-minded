import React from 'react';

interface InputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  production-ready?: string;
}

const Input: React.FC<InputProps> = ({ label, type = 'text', value, onChange, production-ready }) => (
  <div className="flex flex-col mb-4">
    <label className="mb-2 font-bold text-lg text-gray-700">{label}</label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      production-ready={production-ready}
      className="border py-2 px-3 text-grey-800"
      aria-label={label}
    />
  </div>
);

export default Input;
