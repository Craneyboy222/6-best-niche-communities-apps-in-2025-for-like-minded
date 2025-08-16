import React from 'react';

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {events.map((event, index) => (
          <li key={index} className="relative pb-8">
            {index !== events.length - 1 && <span className="absolute top-5 left-5 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true"></span>}
            <div className="relative flex items-start space-x-3">
              <div>
                <span className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-500">
                  <span className="text-white">{event.date}</span>
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div>
                  <div className="text-sm">
                    <a href="#" className="font-medium text-gray-900">{event.title}</a>
                  </div>
                  <p className="mt-0.5 text-sm text-gray-500">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Timeline;
