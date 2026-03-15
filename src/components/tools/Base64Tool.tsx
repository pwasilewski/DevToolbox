import React, { useState } from 'react';
import { Copy, Check, Trash2, ArrowLeftRight } from 'lucide-react';

export const Base64Tool: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEncode = () => {
    try {
      setOutput(btoa(input));
      setError(null);
    } catch (e: any) {
      setError('Invalid input for Base64 encoding');
    }
  };

  const handleDecode = () => {
    try {
      setOutput(atob(input));
      setError(null);
    } catch (e: any) {
      setError('Invalid Base64 string for decoding');
    }
  };

  const handleSwap = () => {
    setInput(output);
    setOutput('');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto pr-2">
      <div className="flex flex-col gap-6 flex-1 min-h-0">
        <div className="flex flex-col gap-2 h-[200px] sm:h-auto sm:flex-1">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono text-gray-500 uppercase tracking-wider">Input</label>
            <button
              onClick={() => setInput('')}
              className="p-1 hover:bg-[#2d2e32] text-gray-500 rounded"
            >
              <Trash2 size={14} />
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-[#1e1e1e] border border-[#2d2e32] rounded-lg p-4 text-gray-200 font-mono text-sm focus:outline-none focus:border-emerald-500/50 resize-none"
            placeholder="Enter text to encode or decode..."
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-2 items-center justify-center py-2">
          <button
            onClick={handleEncode}
            className="w-full sm:w-auto px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded shadow-lg transition-all active:scale-95"
          >
            ENCODE
          </button>
          <button
            onClick={handleSwap}
            className="p-2 bg-[#2d2e32] hover:bg-[#3d3e42] text-gray-400 rounded-full border border-[#3d3e42] shadow-lg transition-all"
            title="Swap input/output"
          >
            <ArrowLeftRight size={16} />
          </button>
          <button
            onClick={handleDecode}
            className="w-full sm:w-auto px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold rounded shadow-lg transition-all active:scale-95"
          >
            DECODE
          </button>
        </div>

        <div className="flex flex-col gap-2 h-[200px] sm:h-auto sm:flex-1">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono text-gray-500 uppercase tracking-wider">Output</label>
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-2 py-1 hover:bg-[#2d2e32] text-gray-400 hover:text-gray-200 rounded text-xs transition-colors"
            >
              {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
              {copied ? 'COPIED' : 'COPY'}
            </button>
          </div>
          <textarea
            value={output}
            readOnly
            className="flex-1 bg-[#151619] border border-[#2d2e32] rounded-lg p-4 text-emerald-500 font-mono text-sm focus:outline-none resize-none"
            placeholder="Result will appear here..."
          />
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-red-400 text-sm font-mono">
          {error}
        </div>
      )}
    </div>
  );
};
