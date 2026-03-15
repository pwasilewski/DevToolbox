import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { Copy, Check, Trash2, Maximize2, Minimize2 } from 'lucide-react';

export const JsonTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormat = () => {
    try {
      if (!input.trim()) return;
      const parsed = JSON.parse(input);
      setInput(JSON.stringify(parsed, null, 2));
      setError(null);
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleMinify = () => {
    try {
      if (!input.trim()) return;
      const parsed = JSON.parse(input);
      setInput(JSON.stringify(parsed));
      setError(null);
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(input);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInput('');
    setError(null);
  };

  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={handleFormat}
            className="flex-1 sm:flex-none px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded transition-colors"
          >
            Beautify
          </button>
          <button
            onClick={handleMinify}
            className="flex-1 sm:flex-none px-3 py-1.5 bg-[#2d2e32] hover:bg-[#3d3e42] text-gray-200 text-sm font-medium rounded border border-[#3d3e42] transition-colors"
          >
            Minify
          </button>
        </div>
        <div className="flex gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={handleCopy}
            className="p-1.5 hover:bg-[#2d2e32] text-gray-400 hover:text-gray-200 rounded transition-colors"
            title="Copy to clipboard"
          >
            {copied ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
          </button>
          <button
            onClick={handleClear}
            className="p-1.5 hover:bg-[#2d2e32] text-gray-400 hover:text-red-400 rounded transition-colors"
            title="Clear"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 border border-[#2d2e32] rounded-lg overflow-hidden bg-[#1e1e1e]">
        <Editor
          height="100%"
          defaultLanguage="json"
          theme="vs-dark"
          value={input}
          onChange={(value) => setInput(value || '')}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 16, bottom: 16 }
          }}
        />
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-red-400 text-sm font-mono">
          Error: {error}
        </div>
      )}
    </div>
  );
};
