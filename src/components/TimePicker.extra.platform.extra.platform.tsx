import React from 'react';
import 'rc-time-picker/assets/index.css';
import TimePicker from 'rc-time-picker';

interface TimePickerProps {
  value: moment.Moment;
  onChange: (value: moment.Moment) => void;
  className?: string;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange, className }) => {
  return (
    <TimePicker
      value={value}
      onChange={onChange}
      className={className}
      aria-label="Select time"
    />
  );
};

export default CustomTimePicker;