
import React from 'react';

const mockEvents = {
    '5': [{ title: 'History Ch. 3', color: 'bg-blue-500' }],
    '8': [{ title: 'Quiz: Biology', color: 'bg-green-500' }],
    '12': [{ title: 'Math Practice', color: 'bg-purple-500' }, { title: 'Essay Draft', color: 'bg-yellow-500' }],
    '20': [{ title: 'Finals Prep', color: 'bg-red-500' }],
    '23': [{ title: 'Study Group', color: 'bg-indigo-500' }],
};

export const Planner: React.FC = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const monthName = today.toLocaleString('default', { month: 'long' });

    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const renderDays = () => {
        const days = [];
        for (let i = 0; i < firstDayOfMonth; i++) {
            days.push(<div key={`empty-${i}`} className="border-r border-b border-slate-200"></div>);
        }
        for (let day = 1; day <= daysInMonth; day++) {
            const eventsForDay = mockEvents[day.toString() as keyof typeof mockEvents] || [];
            days.push(
                <div key={day} className="border-r border-b border-slate-200 p-2 min-h-[120px]">
                    <div className="font-semibold text-slate-700">{day}</div>
                    <div className="space-y-1 mt-1">
                        {eventsForDay.map((event, index) => (
                            <div key={index} className={`p-1 text-xs text-white rounded ${event.color} truncate`}>
                                {event.title}
                            </div>
                        ))}
                    </div>
                </div>
            );
        }
        return days;
    };

    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-slate-800">{monthName} {year}</h1>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition">
                    Suggest Plan
                </button>
            </div>
            <div className="grid grid-cols-7">
                {weekdays.map(day => (
                    <div key={day} className="text-center font-bold text-slate-500 p-2 border-b-2 border-slate-200">{day}</div>
                ))}
            </div>
            <div className="grid grid-cols-7 grid-rows-5 border-l border-t border-slate-200">
                {renderDays()}
            </div>
        </div>
    );
};
