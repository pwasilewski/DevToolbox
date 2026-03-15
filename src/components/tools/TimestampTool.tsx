import React, { useState } from 'react';
import { Trash2, Calendar, Clock } from 'lucide-react';

export const TimestampTool: React.FC = () => {
  const [timestamp, setTimestamp] = useState(Math.floor(Date.now() / 1000).toString());
  const [date, setDate] = useState(new Date().toISOString());

  const handleTimestampChange = (val: string) => {
    setTimestamp(val);
    try {
      const t = parseInt(val);
      if (!isNaN(t)) {
        // Check if it's milliseconds or seconds
        const d = val.length > 10 ? new Date(t) : new Date(t * 1000);
        setDate(d.toISOString());
      }
    } catch (e) {}
  };

  const handleDateChange = (val: string) => {
    setDate(val);
    try {
      const d = new Date(val);
      if (!isNaN(d.getTime())) {
        setTimestamp(Math.floor(d.getTime() / 1000).toString());
      }
    } catch (e) {}
  };

  const setNow = () => {
    const now = Date.now();
    setTimestamp(Math.floor(now / 1000).toString());
    setDate(new Date(now).toISOString());
  };

  return (
    <div className="h-full flex flex-col gap-8 max-w-2xl mx-auto pt-8">
      <div className="flex justify-center">
        <button
          onClick={setNow}
          className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg shadow-xl transition-all active:scale-95"
        >
          <Clock size={20} />
          SET TO NOW
        </button>
      </div>

      <div className="space-y-8">
        <div className="flex flex-col gap-3">
          <label className="text-xs font-mono text-gray-500 uppercase tracking-widest flex items-center gap-2">
            <Clock size={14} />
            Unix Timestamp (seconds)
          </label>
          <input
            type="text"
            value={timestamp}
            onChange={(e) => handleTimestampChange(e.target.value)}
            className="w-full bg-[#1e1e1e] border border-[#2d2e32] rounded-lg p-4 text-2xl text-emerald-500 font-mono focus:outline-none focus:border-emerald-500/50"
          />
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-xs font-mono text-gray-500 uppercase tracking-widest flex items-center gap-2">
            <Calendar size={14} />
            ISO 8601 Date
          </label>
          <input
            type="text"
            value={date}
            onChange={(e) => handleDateChange(e.target.value)}
            className="w-full bg-[#1e1e1e] border border-[#2d2e32] rounded-lg p-4 text-2xl text-blue-400 font-mono focus:outline-none focus:border-blue-500/50"
          />
        </div>
      </div>

      <div className="mt-8 p-6 bg-[#151619] border border-[#2d2e32] rounded-xl">
        <h3 className="text-gray-400 text-xs font-mono uppercase tracking-widest mb-4">Relative Time</h3>
        <div className="text-3xl text-gray-200 font-light">
          {new Date(parseInt(timestamp) * 1000).toLocaleString()}
        </div>
      </div>
    </div>
  );
};
