import React from 'react';
import { 
  Braces, 
  FileDiff, 
  Code2, 
  Binary, 
  Link, 
  ShieldCheck, 
  Clock,
  ChevronLeft,
  ChevronRight,
  Terminal,
  Type,
  Timer,
  FileText,
  FileDown
} from 'lucide-react';
import { TOOLS } from '../constants';
import { ToolId } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const ICON_MAP: Record<string, any> = {
  Braces,
  FileDiff,
  Code2,
  Binary,
  Link,
  ShieldCheck,
  Clock,
  Type,
  Timer,
  FileText,
  FileDown
};

interface SidebarProps {
  activeTool: ToolId;
  onSelectTool: (id: ToolId) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeTool, 
  onSelectTool, 
  collapsed, 
  setCollapsed,
  isMobileOpen,
  setIsMobileOpen
}) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside 
        className={cn(
          "bg-[#151619] border-r border-[#2d2e32] transition-all duration-300 flex flex-col h-screen sticky top-0 z-50",
          "fixed md:sticky left-0",
          isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
          collapsed ? "w-16" : "w-64"
        )}
      >
        <div className="p-4 flex items-center justify-between border-bottom border-[#2d2e32]">
          {(isMobileOpen || !collapsed) && (
            <div className="flex items-center gap-2 text-white font-mono font-bold tracking-tighter">
              <Terminal className="w-5 h-5 text-emerald-500" />
              <span>DEV_TOOLBOX</span>
            </div>
          )}
          <button 
            onClick={() => isMobileOpen ? setIsMobileOpen(false) : setCollapsed(!collapsed)}
            className="p-1 hover:bg-[#2d2e32] rounded text-gray-400 transition-colors"
          >
            {isMobileOpen ? <ChevronLeft size={20} /> : (collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />)}
          </button>
        </div>

      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {TOOLS.map((tool) => {
          const Icon = ICON_MAP[tool.icon];
          const isActive = activeTool === tool.id;
          
          return (
            <button
              key={tool.id}
              onClick={() => onSelectTool(tool.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all group relative",
                isActive 
                  ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" 
                  : "text-gray-400 hover:bg-[#2d2e32] hover:text-gray-200"
              )}
              title={collapsed ? tool.name : undefined}
            >
              <Icon size={20} className={cn(isActive ? "text-emerald-500" : "text-gray-400 group-hover:text-gray-200")} />
              {(isMobileOpen || !collapsed) && (
                <div className="flex flex-col items-start overflow-hidden">
                  <span className="text-sm font-medium whitespace-nowrap">{tool.name}</span>
                </div>
              )}
              {collapsed && !isMobileOpen && isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500 rounded-r" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#2d2e32]">
        {(isMobileOpen || !collapsed) && (
          <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">
            v1.0.0 // OFFLINE_READY
          </div>
        )}
      </div>
    </aside>
    </>
  );
};
