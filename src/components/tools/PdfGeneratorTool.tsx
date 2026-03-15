import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { LoremIpsum } from 'lorem-ipsum';
import { 
  FileDown, 
  Settings2, 
  Download, 
  FileStack, 
  HardDrive,
  Type,
  Layout,
  Maximize
} from 'lucide-react';

type GenMode = 'pages' | 'size';
type ContentType = 'lorem' | 'placeholder' | 'random';

export const PdfGeneratorTool: React.FC = () => {
  const [mode, setMode] = useState<GenMode>('pages');
  const [targetPages, setTargetPages] = useState(5);
  const [targetSize, setTargetSize] = useState(1); // MB
  const [pageSize, setPageSize] = useState<'a4' | 'letter' | 'a3'>('a4');
  const [contentType, setContentType] = useState<ContentType>('lorem');
  const [fontSize, setFontSize] = useState(10);
  const [margin, setMargin] = useState(20);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const generateContent = (lorem: LoremIpsum) => {
    switch (contentType) {
      case 'lorem':
        return lorem.generateParagraphs(5);
      case 'placeholder':
        return "DEVELOPER_TOOLBOX_PLACEHOLDER_CONTENT ".repeat(200);
      case 'random':
        return Array.from({ length: 1000 }, () => 
          Math.random().toString(36).substring(2)
        ).join(' ');
      default:
        return '';
    }
  };

  const generatePdf = async () => {
    setGenerating(true);
    setProgress(0);
    
    try {
      const doc = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: pageSize,
      });

      const lorem = new LoremIpsum();
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const textWidth = pageWidth - (margin * 2);
      
      doc.setFontSize(fontSize);

      let currentPages = 0;
      let currentSize = 0;
      const targetBytes = targetSize * 1024 * 1024;

      const addPageContent = () => {
        // Generate more content per page to reach target size faster
        const iterations = mode === 'size' && targetSize > 10 ? 10 : 1;
        for (let j = 0; j < iterations; j++) {
          const content = generateContent(lorem);
          const lines = doc.splitTextToSize(content, textWidth);
          // Only add text if it fits or we are at the start of the page
          doc.text(lines, margin, margin + (j * 20)); 
        }
      };

      if (mode === 'pages') {
        for (let i = 0; i < targetPages; i++) {
          if (i > 0) doc.addPage();
          addPageContent();
          setProgress(Math.round(((i + 1) / targetPages) * 100));
          if (i % 10 === 0) await new Promise(r => setTimeout(r, 0));
        }
      } else {
        // Size mode
        let safetyCounter = 0;
        const maxPages = 2000; // Increased safety limit
        
        while (currentSize < targetBytes && safetyCounter < maxPages) {
          if (safetyCounter > 0) doc.addPage();
          addPageContent();
          
          // Optimization: Only check size every few pages for large targets
          if (safetyCounter % (targetSize > 50 ? 20 : 5) === 0 || safetyCounter === 0) {
            const blob = doc.output('blob');
            currentSize = blob.size;
          } else {
            // Estimate size increase
            currentSize += 50000; // Rough estimate per dense page
          }
          
          safetyCounter++;
          setProgress(Math.min(99, Math.round((currentSize / targetBytes) * 100)));
          
          if (safetyCounter % 10 === 0) await new Promise(r => setTimeout(r, 0));
        }
      }

      setProgress(100);
      doc.save(`dev-toolbox-gen-${mode}-${Date.now()}.pdf`);
    } catch (e) {
      console.error('PDF Generation failed', e);
    } finally {
      setTimeout(() => {
        setGenerating(false);
        setProgress(0);
      }, 500);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto pr-2">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mode Selection */}
        <div className="flex flex-col gap-3 p-5 bg-[#1e1e1e] border border-[#2d2e32] rounded-xl">
          <label className="text-xs font-mono text-gray-500 uppercase tracking-widest flex items-center gap-2">
            <Settings2 size={14} />
            Generation Mode
          </label>
          <div className="grid grid-cols-2 gap-2 p-1 bg-[#2d2e32] rounded-lg">
            <button
              onClick={() => setMode('pages')}
              className={`flex items-center justify-center gap-2 py-2 text-xs font-bold rounded transition-all ${mode === 'pages' ? 'bg-emerald-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <FileStack size={14} />
              PAGE COUNT
            </button>
            <button
              onClick={() => setMode('size')}
              className={`flex items-center justify-center gap-2 py-2 text-xs font-bold rounded transition-all ${mode === 'size' ? 'bg-emerald-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <HardDrive size={14} />
              FILE SIZE
            </button>
          </div>

          <div className="mt-2">
            {mode === 'pages' ? (
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono text-gray-500 uppercase">Number of Pages</label>
                <input
                  type="number"
                  min="1"
                  max="500"
                  value={targetPages}
                  onChange={(e) => setTargetPages(parseInt(e.target.value) || 1)}
                  className="bg-[#2d2e32] border border-[#3d3e42] rounded px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50"
                />
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono text-gray-500 uppercase">Target Size (MB)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    max="2000"
                    value={targetSize}
                    onChange={(e) => setTargetSize(parseFloat(e.target.value) || 0.1)}
                    className="flex-1 bg-[#2d2e32] border border-[#3d3e42] rounded px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50"
                  />
                  <span className="text-xs font-mono text-gray-500">MB</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Layout Settings */}
        <div className="flex flex-col gap-3 p-5 bg-[#1e1e1e] border border-[#2d2e32] rounded-xl">
          <label className="text-xs font-mono text-gray-500 uppercase tracking-widest flex items-center gap-2">
            <Layout size={14} />
            Layout & Content
          </label>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-gray-500 uppercase">Page Size</label>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(e.target.value as any)}
                className="bg-[#2d2e32] border border-[#3d3e42] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50"
              >
                <option value="a4">A4</option>
                <option value="letter">Letter</option>
                <option value="a3">A3</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-gray-500 uppercase">Content Type</label>
              <select
                value={contentType}
                onChange={(e) => setContentType(e.target.value as any)}
                className="bg-[#2d2e32] border border-[#3d3e42] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50"
              >
                <option value="lorem">Lorem Ipsum</option>
                <option value="placeholder">Placeholder</option>
                <option value="random">Random Text</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-gray-500 uppercase">Font Size ({fontSize}pt)</label>
              <input
                type="range"
                min="6"
                max="24"
                value={fontSize}
                onChange={(e) => setFontSize(parseInt(e.target.value))}
                className="accent-emerald-500"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-gray-500 uppercase">Margin ({margin}mm)</label>
              <input
                type="range"
                min="5"
                max="50"
                value={margin}
                onChange={(e) => setMargin(parseInt(e.target.value))}
                className="accent-emerald-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 bg-[#151619] border border-[#2d2e32] border-dashed rounded-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-500/5 opacity-20 pointer-events-none" />
        
        {generating ? (
          <div className="flex flex-col items-center gap-6 z-10">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle
                  className="text-[#2d2e32] stroke-current"
                  strokeWidth="8"
                  fill="transparent"
                  r="40"
                  cx="50"
                  cy="50"
                />
                <circle
                  className="text-emerald-500 stroke-current transition-all duration-300"
                  strokeWidth="8"
                  strokeDasharray={251.2}
                  strokeDashoffset={251.2 - (251.2 * progress) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                  r="40"
                  cx="50"
                  cy="50"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-lg sm:text-xl font-mono font-bold text-white">
                {progress}%
              </div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-emerald-500 font-bold uppercase tracking-widest animate-pulse text-sm sm:text-base">Generating PDF</span>
              <span className="text-gray-500 text-[10px] sm:text-xs font-mono">Assembling document structure...</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6 z-10">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500">
              <FileDown size={32} />
            </div>
            <div className="text-center">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Ready to Generate</h3>
              <p className="text-gray-500 text-xs sm:text-sm max-w-xs mx-auto">
                Configure your document constraints above and click the button below to start the generation process.
              </p>
            </div>
            <button
              onClick={generatePdf}
              className="group flex items-center gap-3 px-6 py-3 sm:px-8 sm:py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-2xl transition-all active:scale-95 text-sm sm:text-base"
            >
              <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
              START GENERATION
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 p-4 bg-blue-500/5 border border-blue-500/10 rounded-lg">
        <Maximize size={16} className="text-blue-400" />
        <div className="flex flex-col gap-1">
          <p className="text-xs text-blue-300/70 font-mono">
            Note: For large file sizes, the generation may take a few moments as the system iteratively fills content to match your target.
          </p>
          {(mode === 'size' && targetSize > 100) || (mode === 'pages' && targetPages > 500) ? (
            <p className="text-xs text-amber-400 font-mono font-bold">
              ⚠️ Warning: Large documents may impact browser performance or hit memory limits.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
};
