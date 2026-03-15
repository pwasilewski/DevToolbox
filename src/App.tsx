import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ToolId } from './types';
import { TOOLS } from './constants';
import { JsonTool } from './components/tools/JsonTool';
import { DiffTool } from './components/tools/DiffTool';
import { FormatterTool } from './components/tools/FormatterTool';
import { Base64Tool } from './components/tools/Base64Tool';
import { UrlTool } from './components/tools/UrlTool';
import { TimestampTool } from './components/tools/TimestampTool';
import { JwtTool } from './components/tools/JwtTool';
import { CaseConverterTool } from './components/tools/CaseConverterTool';
import { CronParserTool } from './components/tools/CronParserTool';
import { LoremIpsumTool } from './components/tools/LoremIpsumTool';
import { PdfGeneratorTool } from './components/tools/PdfGeneratorTool';
import { ShieldAlert, Menu, X } from 'lucide-react';

const ToolPlaceholder: React.FC<{ name: string }> = ({ name }) => (
  <div className="h-full flex flex-col items-center justify-center text-gray-500 gap-4">
    <ShieldAlert size={48} className="opacity-20" />
    <div className="text-xl font-mono opacity-50 uppercase tracking-widest">
      {name} Tool Coming Soon
    </div>
  </div>
);

export default function App() {
  const [activeTool, setActiveTool] = useState<ToolId>('json');
  const [collapsed, setCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderTool = () => {
    switch (activeTool) {
      case 'json': return <JsonTool />;
      case 'diff': return <DiffTool />;
      case 'formatter': return <FormatterTool />;
      case 'base64': return <Base64Tool />;
      case 'url': return <UrlTool />;
      case 'jwt': return <JwtTool />;
      case 'timestamp': return <TimestampTool />;
      case 'case': return <CaseConverterTool />;
      case 'cron': return <CronParserTool />;
      case 'lorem': return <LoremIpsumTool />;
      case 'pdf': return <PdfGeneratorTool />;
      default: return <ToolPlaceholder name={activeTool} />;
    }
  };

  const currentTool = TOOLS.find(t => t.id === activeTool);

  return (
    <div className="flex h-screen bg-[#0d0e10] text-gray-200 overflow-hidden selection:bg-emerald-500/30">
      <Sidebar 
        activeTool={activeTool} 
        onSelectTool={(id) => {
          setActiveTool(id);
          setIsMobileMenuOpen(false);
        }} 
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        isMobileOpen={isMobileMenuOpen}
        setIsMobileOpen={setIsMobileMenuOpen}
      />
      
      <main className="flex-1 flex flex-col min-w-0 relative">
        <header className="h-16 border-b border-[#2d2e32] bg-[#151619] flex items-center px-4 md:px-8 justify-between shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 hover:bg-[#2d2e32] rounded-lg text-gray-400 md:hidden transition-colors"
            >
              <Menu size={24} />
            </button>
            <div className="flex flex-col">
              <h1 className="text-base md:text-lg font-bold text-white tracking-tight leading-tight truncate max-w-[150px] sm:max-w-none">
                {currentTool?.name}
              </h1>
              <p className="text-[10px] md:text-xs text-gray-500 font-mono uppercase tracking-wider truncate max-w-[150px] sm:max-w-none">
                {currentTool?.description}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-[#2d2e32] rounded-full border border-[#3d3e42]">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">System Online</span>
            </div>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-8 overflow-hidden">
          <div className="h-full bg-[#151619] border border-[#2d2e32] rounded-xl p-4 md:p-6 shadow-2xl relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] -mr-32 -mt-32 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 blur-[100px] -ml-32 -mb-32 pointer-events-none" />
            
            <div className="relative h-full">
              {renderTool()}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
