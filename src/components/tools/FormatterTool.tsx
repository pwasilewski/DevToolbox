import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Copy, Check, Trash2 } from 'lucide-react';
import yaml from 'js-yaml';
import formatXml from 'xml-formatter';

type FormatType = 'xml' | 'yaml' | 'javascript' | 'css' | 'html';

export const FormatterTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [type, setType] = useState<FormatType>('xml');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormat = () => {
    try {
      if (!input.trim()) return;
      let formatted = '';
      
      switch (type) {
        case 'xml':
          formatted = formatXml(input, {
            indentation: '  ',
            collapseContent: true,
            lineSeparator: '\n'
          });
          break;
        case 'yaml':
          const parsedYaml = yaml.load(input);
          formatted = yaml.dump(parsedYaml, { indent: 2 });
          break;
        default:
          formatted = input; // Basic fallback
      }
      
      setInput(formatted);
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

  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <select
            value={type}
            onChange={(e) => setType(e.target.value as FormatType)}
            className="bg-[#2d2e32] text-gray-200 text-sm font-medium rounded border border-[#3d3e42] px-2 py-1.5 focus:outline-none focus:border-emerald-500/50"
          >
            <option value="xml">XML</option>
            <option value="yaml">YAML</option>
          </select>
          <button
            onClick={handleFormat}
            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded transition-colors"
          >
            Format
          </button>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="p-1.5 hover:bg-[#2d2e32] text-gray-400 hover:text-gray-200 rounded transition-colors"
            title="Copy to clipboard"
          >
            {copied ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
          </button>
          <button
            onClick={() => setInput('')}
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
          language={type}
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
