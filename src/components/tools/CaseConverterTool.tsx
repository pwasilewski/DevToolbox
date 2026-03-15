import React, { useState } from 'react';
import { Copy, Check, Trash2 } from 'lucide-react';
import { camelCase, snakeCase, kebabCase, startCase, lowerCase, upperCase } from 'lodash';

export const CaseConverterTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);

  const pascalCase = (str: string) => startCase(camelCase(str)).replace(/ /g, '');

  const formats = [
    { name: 'camelCase', fn: camelCase },
    { name: 'PascalCase', fn: pascalCase },
    { name: 'snake_case', fn: snakeCase },
    { name: 'kebab-case', fn: kebabCase },
    { name: 'UPPERCASE', fn: upperCase },
    { name: 'lowercase', fn: lowerCase },
  ];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex flex-col gap-2 shrink-0">
        <div className="flex items-center justify-between">
          <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">Input Text</label>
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
          className="h-32 bg-[#1e1e1e] border border-[#2d2e32] rounded-lg p-3 text-gray-200 font-mono text-sm focus:outline-none focus:border-emerald-500/50 resize-none"
          placeholder="Enter text to convert..."
        />
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {formats.map((format) => {
          const result = input ? format.fn(input) : '';
          return (
            <div key={format.name} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{format.name}</span>
                <button
                  onClick={() => handleCopy(result)}
                  disabled={!result}
                  className="p-1 hover:bg-[#2d2e32] text-gray-500 hover:text-emerald-500 disabled:opacity-0 transition-all"
                >
                  <Copy size={14} />
                </button>
              </div>
              <div className="bg-[#151619] border border-[#2d2e32] rounded p-3 font-mono text-sm text-gray-300 break-all min-h-[42px]">
                {result}
              </div>
            </div>
          );
        })}
      </div>
      
      {copied && (
        <div className="fixed bottom-12 right-12 bg-emerald-600 text-white px-4 py-2 rounded-full shadow-2xl flex items-center gap-2 animate-bounce">
          <Check size={16} />
          <span className="text-sm font-bold">COPIED TO CLIPBOARD</span>
        </div>
      )}
    </div>
  );
};
