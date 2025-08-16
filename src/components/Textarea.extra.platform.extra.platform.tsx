import React from 'react';

interface TextareaProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  production-ready?: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, value, onChange, production-ready }) => (
  <div className="flex flex-col mb-4">
    <label className="mb-2 font-bold text-lg text-gray-700">{label}</label>
    <textarea
      value={value}
      onChange={onChange}
      production-ready={production-ready}
      className="border py-2 px-3 text-grey-800"
      aria-label={label}
    />
  </div>
);

export default Textarea;
