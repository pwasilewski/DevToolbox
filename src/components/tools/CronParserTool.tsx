import React, { useState, useEffect } from 'react';
import cronstrue from 'cronstrue';
import { 
  Timer, 
  AlertCircle, 
  CheckCircle2, 
  BookOpen, 
  Wand2, 
  Copy, 
  Check,
  Info,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export const CronParserTool: React.FC = () => {
  const [expression, setExpression] = useState('*/5 * * * *');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showRef, setShowRef] = useState(false);
  
  // Builder State
  const [builderType, setBuilderType] = useState('minutes');
  const [builderMinutes, setBuilderMinutes] = useState('5');
  const [builderHour, setBuilderHour] = useState('12');
  const [builderMinute, setBuilderMinute] = useState('0');
  const [builderDay, setBuilderDay] = useState('1');
  const [builderWeekday, setBuilderWeekday] = useState('1');

  useEffect(() => {
    try {
      if (!expression.trim()) {
        setDescription('');
        setError(null);
        return;
      }
      const desc = cronstrue.toString(expression, { use24HourTimeFormat: true });
      setDescription(desc);
      setError(null);
    } catch (e: any) {
      setError(e.toString());
      setDescription('');
    }
  }, [expression]);

  const handleCopy = () => {
    navigator.clipboard.writeText(expression);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const updateFromBuilder = () => {
    let newExpr = '* * * * *';
    switch (builderType) {
      case 'minutes':
        newExpr = `*/${builderMinutes} * * * *`;
        break;
      case 'daily':
        newExpr = `${builderMinute} ${builderHour} * * *`;
        break;
      case 'weekly':
        newExpr = `${builderMinute} ${builderHour} * * ${builderWeekday}`;
        break;
      case 'monthly':
        newExpr = `${builderMinute} ${builderHour} ${builderDay} * *`;
        break;
    }
    setExpression(newExpr);
  };

  useEffect(() => {
    updateFromBuilder();
  }, [builderType, builderMinutes, builderHour, builderMinute, builderDay, builderWeekday]);

  const examples = [
    { expr: '*/5 * * * *', label: 'Every 5 minutes' },
    { expr: '0 0 * * *', label: 'Every day at midnight' },
    { expr: '0 8 * * 1', label: 'Every Monday at 08:00' },
    { expr: '30 18 * * 1-5', label: 'Weekdays at 18:30' },
    { expr: '0 0 1 * *', label: 'First day of every month' },
  ];

  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto pr-2 pb-8">
      {/* Header & Input */}
      <div className="flex flex-col gap-4 shrink-0">
        <div className="flex items-center justify-between">
          <label className="text-xs font-mono text-gray-500 uppercase tracking-widest flex items-center gap-2">
            <Timer size={14} />
            Cron Expression
          </label>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-1 bg-[#2d2e32] hover:bg-[#3d3e42] text-gray-400 hover:text-white text-[10px] font-bold rounded border border-[#3d3e42] transition-all"
          >
            {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
            {copied ? 'COPIED' : 'COPY EXPR'}
          </button>
        </div>
        <input
          type="text"
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          className="w-full bg-[#1e1e1e] border border-[#2d2e32] rounded-xl p-4 sm:p-6 text-2xl sm:text-3xl text-emerald-500 font-mono focus:outline-none focus:border-emerald-500/50 text-center shadow-2xl"
          placeholder="* * * * *"
        />
      </div>

      {/* Result Display */}
      <div className="shrink-0">
        {error ? (
          <div className="p-5 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-4">
            <AlertCircle className="text-red-400 shrink-0" size={20} />
            <div className="flex flex-col gap-1">
              <span className="text-red-400 font-bold text-[10px] uppercase tracking-wider">Invalid Expression</span>
              <p className="text-red-300/70 text-sm font-mono">{error}</p>
            </div>
          </div>
        ) : description ? (
          <div className="p-5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-4">
            <CheckCircle2 className="text-emerald-400 shrink-0" size={20} />
            <div className="flex flex-col gap-1">
              <span className="text-emerald-400 font-bold text-[10px] uppercase tracking-wider">Human Readable (24h)</span>
              <p className="text-xl text-white font-medium leading-tight">{description}</p>
            </div>
          </div>
        ) : null}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Visual Builder */}
        <div className="flex flex-col gap-4 p-5 bg-[#1e1e1e] border border-[#2d2e32] rounded-xl">
          <div className="flex items-center gap-2 text-xs font-mono text-gray-400 uppercase tracking-widest">
            <Wand2 size={14} className="text-emerald-500" />
            Visual Builder
          </div>
          
          <div className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-gray-500 uppercase">Frequency</label>
              <select 
                value={builderType}
                onChange={(e) => setBuilderType(e.target.value)}
                className="bg-[#2d2e32] border border-[#3d3e42] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50"
              >
                <option value="minutes">Every X Minutes</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            {builderType === 'minutes' && (
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-gray-500 uppercase">Every X Minutes</label>
                <input 
                  type="number" 
                  min="1" max="59"
                  value={builderMinutes}
                  onChange={(e) => setBuilderMinutes(e.target.value)}
                  className="bg-[#2d2e32] border border-[#3d3e42] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                />
              </div>
            )}

            {(builderType === 'daily' || builderType === 'weekly' || builderType === 'monthly') && (
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 uppercase">Hour (0-23)</label>
                  <input 
                    type="number" min="0" max="23"
                    value={builderHour}
                    onChange={(e) => setBuilderHour(e.target.value)}
                    className="bg-[#2d2e32] border border-[#3d3e42] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 uppercase">Minute (0-59)</label>
                  <input 
                    type="number" min="0" max="59"
                    value={builderMinute}
                    onChange={(e) => setBuilderMinute(e.target.value)}
                    className="bg-[#2d2e32] border border-[#3d3e42] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>
              </div>
            )}

            {builderType === 'weekly' && (
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-gray-500 uppercase">Day of Week</label>
                <select 
                  value={builderWeekday}
                  onChange={(e) => setBuilderWeekday(e.target.value)}
                  className="bg-[#2d2e32] border border-[#3d3e42] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                >
                  <option value="0">Sunday</option>
                  <option value="1">Monday</option>
                  <option value="2">Tuesday</option>
                  <option value="3">Wednesday</option>
                  <option value="4">Thursday</option>
                  <option value="5">Friday</option>
                  <option value="6">Saturday</option>
                </select>
              </div>
            )}

            {builderType === 'monthly' && (
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-gray-500 uppercase">Day of Month (1-31)</label>
                <input 
                  type="number" min="1" max="31"
                  value={builderDay}
                  onChange={(e) => setBuilderDay(e.target.value)}
                  className="bg-[#2d2e32] border border-[#3d3e42] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                />
              </div>
            )}
          </div>
        </div>

        {/* Examples & Reference */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h3 className="text-gray-500 text-[10px] font-mono uppercase tracking-[0.2em] flex items-center gap-2">
              <Info size={12} />
              Quick Presets
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {examples.map((ex) => (
                <button
                  key={ex.expr}
                  onClick={() => setExpression(ex.expr)}
                  className="group px-4 py-2.5 bg-[#1e1e1e] hover:bg-[#2d2e32] text-left rounded border border-[#2d2e32] transition-all flex items-center justify-between"
                >
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-300 font-medium">{ex.label}</span>
                    <span className="text-[10px] text-gray-500 font-mono">{ex.expr}</span>
                  </div>
                  <Wand2 size={14} className="text-gray-600 group-hover:text-emerald-500 transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* Reference Guide */}
          <div className="bg-[#1e1e1e] border border-[#2d2e32] rounded-xl overflow-hidden">
            <button 
              onClick={() => setShowRef(!showRef)}
              className="w-full flex items-center justify-between p-4 hover:bg-[#2d2e32] transition-colors"
            >
              <div className="flex items-center gap-2 text-xs font-mono text-gray-400 uppercase tracking-widest">
                <BookOpen size={14} className="text-blue-400" />
                Syntax Reference
              </div>
              {showRef ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
            </button>
            
            {showRef && (
              <div className="p-4 border-t border-[#2d2e32] space-y-4 bg-[#151619]">
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { field: 'Minute', range: '0-59' },
                    { field: 'Hour', range: '0-23' },
                    { field: 'Day of Month', range: '1-31' },
                    { field: 'Month', range: '1-12' },
                    { field: 'Day of Week', range: '0-6 (Sun-Sat)' },
                  ].map((f) => (
                    <div key={f.field} className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-gray-400">{f.field}</span>
                      <span className="text-emerald-500/70">{f.range}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-[#2d2e32]">
                  <h4 className="text-[10px] font-mono text-gray-500 uppercase mb-2">Special Characters</h4>
                  <div className="space-y-2">
                    <div className="flex gap-2 text-[11px] font-mono">
                      <span className="text-blue-400 w-4">*</span>
                      <span className="text-gray-400">Any value</span>
                    </div>
                    <div className="flex gap-2 text-[11px] font-mono">
                      <span className="text-blue-400 w-4">,</span>
                      <span className="text-gray-400">Value list separator</span>
                    </div>
                    <div className="flex gap-2 text-[11px] font-mono">
                      <span className="text-blue-400 w-4">-</span>
                      <span className="text-gray-400">Range of values</span>
                    </div>
                    <div className="flex gap-2 text-[11px] font-mono">
                      <span className="text-blue-400 w-4">/</span>
                      <span className="text-gray-400">Step values</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
