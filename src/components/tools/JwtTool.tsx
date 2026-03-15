import React, { useState } from 'react';
import { ShieldCheck, AlertCircle, Copy, Check } from 'lucide-react';

export const JwtTool: React.FC = () => {
  const [token, setToken] = useState('');
  const [copied, setCopied] = useState(false);

  const decodeToken = (token: string) => {
    if (!token) return { header: null, payload: null };
    try {
      const parts = token.split('.');
      if (parts.length !== 3) throw new Error('Invalid JWT format');
      
      const header = JSON.parse(atob(parts[0]));
      const payload = JSON.parse(atob(parts[1]));
      
      return { header, payload, error: null };
    } catch (e: any) {
      return { header: null, payload: null, error: e.message };
    }
  };

  const { header, payload, error } = decodeToken(token);

  const handleCopy = (data: any) => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full flex flex-col gap-6 overflow-hidden">
      <div className="flex flex-col gap-2 shrink-0">
        <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">Encoded Token</label>
        <textarea
          value={token}
          onChange={(e) => setToken(e.target.value)}
          className="h-24 bg-[#1e1e1e] border border-[#2d2e32] rounded-lg p-3 text-gray-200 font-mono text-sm focus:outline-none focus:border-emerald-500/50 resize-none"
          placeholder="Paste your JWT here..."
        />
      </div>

      {error ? (
        <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 font-mono text-sm">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      ) : token ? (
        <div className="flex-1 grid grid-cols-2 gap-6 min-h-0 overflow-hidden">
          <div className="flex flex-col gap-2 overflow-hidden">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">Header</label>
              <button onClick={() => handleCopy(header)} className="p-1 hover:bg-[#2d2e32] text-gray-500 rounded">
                <Copy size={14} />
              </button>
            </div>
            <pre className="flex-1 bg-[#151619] border border-[#2d2e32] rounded-lg p-4 text-emerald-500 font-mono text-xs overflow-auto">
              {JSON.stringify(header, null, 2)}
            </pre>
          </div>
          <div className="flex flex-col gap-2 overflow-hidden">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">Payload</label>
              <button onClick={() => handleCopy(payload)} className="p-1 hover:bg-[#2d2e32] text-gray-500 rounded">
                <Copy size={14} />
              </button>
            </div>
            <pre className="flex-1 bg-[#151619] border border-[#2d2e32] rounded-lg p-4 text-blue-400 font-mono text-xs overflow-auto">
              {JSON.stringify(payload, null, 2)}
            </pre>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-600 gap-4 opacity-30">
          <ShieldCheck size={64} />
          <p className="font-mono uppercase tracking-[0.2em] text-sm">Waiting for token input</p>
        </div>
      )}
    </div>
  );
};
