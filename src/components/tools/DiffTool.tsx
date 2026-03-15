import React, { useState } from 'react';
import ReactDiffViewer from 'react-diff-viewer-continued';
import { Trash2, Columns, Rows } from 'lucide-react';

export const DiffTool: React.FC = () => {
  const [oldText, setOldText] = useState('');
  const [newText, setNewText] = useState('');
  const [splitView, setSplitView] = useState(true);

  return (
    <div className="h-full flex flex-col gap-4 overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setSplitView(!splitView)}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#2d2e32] hover:bg-[#3d3e42] text-gray-200 text-sm font-medium rounded border border-[#3d3e42] transition-colors"
          >
            {splitView ? <Rows size={16} /> : <Columns size={16} />}
            {splitView ? 'Unified View' : 'Split View'}
          </button>
        </div>
        <button
          onClick={() => { setOldText(''); setNewText(''); }}
          className="p-1.5 hover:bg-[#2d2e32] text-gray-400 hover:text-red-400 rounded transition-colors"
          title="Clear all"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-64 md:h-48 flex-shrink-0">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-mono text-gray-500 uppercase tracking-wider">Original Text</label>
          <textarea
            value={oldText}
            onChange={(e) => setOldText(e.target.value)}
            className="flex-1 bg-[#1e1e1e] border border-[#2d2e32] rounded-lg p-3 text-gray-200 font-mono text-sm focus:outline-none focus:border-emerald-500/50 resize-none"
            placeholder="Paste original text here..."
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs font-mono text-gray-500 uppercase tracking-wider">Changed Text</label>
          <textarea
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            className="flex-1 bg-[#1e1e1e] border border-[#2d2e32] rounded-lg p-3 text-gray-200 font-mono text-sm focus:outline-none focus:border-emerald-500/50 resize-none"
            placeholder="Paste changed text here..."
          />
        </div>
      </div>

      <div className="flex-1 min-h-0 border border-[#2d2e32] rounded-lg overflow-auto bg-[#1e1e1e] custom-diff-viewer">
        <ReactDiffViewer
          oldValue={oldText}
          newValue={newText}
          splitView={splitView}
          useDarkTheme
          styles={{
            variables: {
              dark: {
                diffViewerBackground: '#1e1e1e',
                diffViewerColor: '#d4d4d4',
                addedBackground: '#2d3e2d',
                addedColor: '#b5cea8',
                removedBackground: '#3e2d2d',
                removedColor: '#ce9178',
                wordAddedBackground: '#3d5c3d',
                wordRemovedBackground: '#5c3d3d',
                addedGutterBackground: '#2d3e2d',
                removedGutterBackground: '#3e2d2d',
                gutterBackground: '#1e1e1e',
                gutterColor: '#858585',
                emptyLineBackground: '#1e1e1e',
                codeFoldGutterBackground: '#1e1e1e',
                codeFoldBackground: '#2d2e32',
                codeFoldContentColor: '#858585',
              }
            }
          }}
        />
      </div>
    </div>
  );
};
