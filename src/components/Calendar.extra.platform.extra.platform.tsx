import React from 'react';
import { Calendar as BigCalendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';

const localizer = momentLocalizer(moment);

interface CalendarProps {
  events: any[];
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ events, className }) => {
  return (
    <BigCalendar
      localizer={localizer}
      events={events}
      startAccessor="start"
      endAccessor="end"
      className={className}
      aria-label="Calendar"
    />
  );
};

export default Calendar;