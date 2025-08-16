import React from 'react';

interface RadioProps {
  name: string;
  options: { value: string; label: string }[];
  selectedValue: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Radio: React.FC<RadioProps> = ({ name, options, selectedValue, onChange }) => (
  <div className="mb-4">
    {options.map((option) => (
      <div key={option.value} className="flex items-center mb-2">
        <input
          type="radio"
          name={name}
          value={option.value}
          checked={selectedValue === option.value}
          onChange={onChange}
          className="mr-2"
          aria-label={option.label}
        />
        <label className="text-lg text-gray-700">{option.label}</label>
      </div>
    ))}
  </div>
);

export default Radio;
