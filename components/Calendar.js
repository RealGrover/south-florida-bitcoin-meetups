import { useState } from 'react';

export default function Calendar({ events }) {
  const [view, setView] = useState('month');
  const [selectedDate, setSelectedDate] = useState(new Date());

  const groupedEvents = events.reduce((acc, event) => {
    const dateKey = event.date.toISOString().split('T')[0];
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(event);
    return acc;
  }, {});

  const daysInMonth = (date) => {
    const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
    const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    const days = [];
    const currentDate = new Date(monthStart);

    while (currentDate <= monthEnd) {
      days.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return days;
  };

  const month = daysInMonth(selectedDate);
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="overflow-x-auto">
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-4">
          <button
            onClick={() => setView('month')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              view === 'month' 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Month
          </button>
          <button
            onClick={() => setView('week')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              view === 'week' 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Week
          </button>
          <button
            onClick={() => setView('day')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              view === 'day' 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Day
          </button>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              const newDate = new Date(selectedDate);
              newDate.setMonth(newDate.getMonth() - 1);
              setSelectedDate(newDate);
            }}
            className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
            &lt;
          </button>
          <div className="text-lg font-semibold text-gray-900">
            {selectedDate.toLocaleDateString('default', {
              month: 'long',
              year: 'numeric'
            })}
          </div>
          <button
            onClick={() => {
              const newDate = new Date(selectedDate);
              newDate.setMonth(newDate.getMonth() + 1);
              setSelectedDate(newDate);
            }}
            className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
            &gt;
          </button>
        </div>
      </div>

      {view === 'month' && (
        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center text-sm font-medium text-gray-600">
              {day}
            </div>
          ))}
          {month.map((date) => {
            const dateKey = date.toISOString().split('T')[0];
            const hasEvents = groupedEvents[dateKey];
            const isToday = dateKey === today;
            const isCurrentMonth = date.getMonth() === selectedDate.getMonth();

            return (
              <div
                key={dateKey}
                className={`p-2 border rounded-lg transition-colors ${
                  isToday 
                    ? 'border-green-600 bg-green-50'
                    : isCurrentMonth 
                      ? 'border-gray-200 hover:border-gray-300'
                      : 'opacity-50 border-gray-100'
                }`}
                onClick={() => setSelectedDate(date)}
              >
                <div className="text-sm font-medium text-gray-900 flex items-center justify-center">
                  {date.getDate()}
                </div>
                {hasEvents && (
                  <div className="space-y-1 mt-1">
                    {hasEvents.slice(0, 3).map((event, index) => (
                      <div
                        key={index}
                        className="w-full h-2 bg-green-600 rounded-full"
                        title={event.title}
                      />>
                    ))}
                    {hasEvents.length > 3 && (
                      <div className="w-full h-2 bg-green-400 rounded-full"></div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {view === 'week' && (
        <div className="grid grid-cols-7 gap-2 mb-4">
          {[...Array(7)].map((_, i) => {
            const dayDate = new Date(selectedDate);
            dayDate.setDate(selectedDate.getDate() - selectedDate.getDay() + i);
            const dateKey = dayDate.toISOString().split('T')[0];
            const hasEvents = groupedEvents[dateKey];
            const isToday = dateKey === today;

            return (
              <div
                key={i}
                className={`p-2 border rounded-lg transition-colors ${
                  isToday 
                    ? 'border-green-600 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedDate(dayDate)}
              >
                <div className="text-sm font-medium text-gray-900 flex items-center justify-center">
                  {dayDate.getDate()}
                </div>
                {hasEvents && (
                  <div className="space-y-1 mt-1">
                    {hasEvents.slice(0, 2).map((event, index) => (
                      <div
                        key={index}
                        className="w-full h-2 bg-green-600 rounded-full"
                        title={event.title}
                      />>
                    ))}
                    {hasEvents.length > 2 && (
                      <div className="w-full h-2 bg-green-400 rounded-full"></div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {view === 'day' && (
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            {selectedDate.toLocaleDateString('default', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </h3>
          
          {groupedEvents[selectedDate.toISOString().split('T')[0]]?.map((event, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow p-4 mb-3 hover:shadow-md transition-shadow">
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                {event.title}
              </h4>
              <div className="flex items-center gap-4 mb-2 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <span className="text-green-600">📍</span>
                  {event.location}
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-blue-600">⏰</span>
                  {event.date.toLocaleTimeString('default', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
              {event.description && (
                <p className="text-sm text-gray-700 mb-2">
                  {event.description}
                </p>
              )}
              <a
                href={event.link}
                target="_blank"
                className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium">
                View Event &gt;
              </a>
            </div>
          )) || (
            <div className="bg-white rounded-lg shadow p-4 text-center">
              <p className="text-gray-600">No events scheduled for this day.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}