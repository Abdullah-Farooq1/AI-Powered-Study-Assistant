import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { AnalyticsData } from '../types';

const mockData: AnalyticsData = {
  studyTime: [
    { day: 'Mon', hours: 2 },
    { day: 'Tue', hours: 3 },
    { day: 'Wed', hours: 1.5 },
    { day: 'Thu', hours: 4 },
    { day: 'Fri', hours: 2.5 },
    { day: 'Sat', hours: 5 },
    { day: 'Sun', hours: 1 },
  ],
  quizScores: [
    { subject: 'History', score: 85 },
    { subject: 'Biology', score: 92 },
    { subject: 'Math', score: 78 },
    { subject: 'Chemistry', score: 95 },
    { subject: 'Literature', score: 88 },
  ],
  flashcardPerformance: {
    total: 150,
    correct: 120,
    incorrect: 30,
  },
};

const COLORS = ['#4f46e5', '#a855f7', '#ec4899'];

export const Dashboard: React.FC = () => {
    const pieData = [
        { name: 'Correct', value: mockData.flashcardPerformance.correct },
        { name: 'Incorrect', value: mockData.flashcardPerformance.incorrect },
    ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-slate-800">Your Progress Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="col-span-1 md:col-span-2 bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-bold mb-4">Weekly Study Hours</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockData.studyTime}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="hours" stroke="#4f46e5" strokeWidth={2} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-bold mb-4">Flashcard Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                // FIX: Cast props to `any` to resolve TypeScript error. `percent` is available at runtime.
                label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#f43f5e'} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-bold mb-4">Recent Quiz Scores (%)</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={mockData.quizScores} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" domain={[0, 100]} />
            <YAxis dataKey="subject" type="category" width={80} />
            <Tooltip />
            <Legend />
            <Bar dataKey="score" fill="#4f46e5" barSize={30} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};