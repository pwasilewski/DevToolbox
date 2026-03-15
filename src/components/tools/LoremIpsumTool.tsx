import React, { useState } from 'react';
import { LoremIpsum } from 'lorem-ipsum';
import { Copy, Check, RefreshCw, FileText } from 'lucide-react';

export const LoremIpsumTool: React.FC = () => {
  const [count, setCount] = useState(3);
  const [unit, setUnit] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [result, setResult] = useState('');
  const [copied, setCopied] = useState(false);

  const generate = () => {
    const lorem = new LoremIpsum({
      sentencesPerParagraph: {
        max: 8,
        min: 4
      },
      wordsPerSentence: {
        max: 16,
        min: 4
      }
    });

    let text = '';
    if (unit === 'paragraphs') text = lorem.generateParagraphs(count);
    else if (unit === 'sentences') text = lorem.generateSentences(count);
    else text = lorem.generateWords(count);

    setResult(text);
  };

  // Initial generation
  React.useEffect(() => {
    generate();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4 p-4 bg-[#1e1e1e] border border-[#2d2e32] rounded-xl shrink-0">
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Count</label>
          <input
            type="number"
            min="1"
            max="100"
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value) || 1)}
            className="w-20 bg-[#2d2e32] border border-[#3d3e42] rounded px-3 py-1.5 text-sm text-white focus:outline-none focus:border-emerald-500/50"
          />
        </div>
        
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Unit</label>
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value as any)}
            className="bg-[#2d2e32] border border-[#3d3e42] rounded px-3 py-1.5 text-sm text-white focus:outline-none focus:border-emerald-500/50"
          >
            <option value="paragraphs">Paragraphs</option>
            <option value="sentences">Sentences</option>
            <option value="words">Words</option>
          </select>
        </div>

        <button
          onClick={generate}
          className="mt-auto flex items-center gap-2 px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded transition-all active:scale-95"
        >
          <RefreshCw size={16} />
          GENERATE
        </button>

        <button
          onClick={handleCopy}
          className="mt-auto flex items-center gap-2 px-4 py-1.5 bg-[#2d2e32] hover:bg-[#3d3e42] text-gray-300 text-sm font-bold rounded border border-[#3d3e42] transition-all"
        >
          {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
          {copied ? 'COPIED' : 'COPY'}
        </button>
      </div>

      <div className="flex-1 min-h-0 bg-[#1e1e1e] border border-[#2d2e32] rounded-xl p-6 overflow-y-auto relative group">
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <FileText size={48} className="text-gray-800" />
        </div>
        <div className="prose prose-invert max-w-none">
          {result.split('\n').map((p, i) => (
            <p key={i} className="text-gray-300 leading-relaxed mb-4 text-lg">
              {p}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};
