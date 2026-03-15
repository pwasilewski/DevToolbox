import { 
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
} from 'lucide-react';
import { Tool } from './types';

export const TOOLS: Tool[] = [
  {
    id: 'json',
    name: 'JSON Tools',
    icon: 'Braces',
    description: 'Beautify, minify, and validate JSON data'
  },
  {
    id: 'diff',
    name: 'Diff Viewer',
    icon: 'FileDiff',
    description: 'Compare two text files side-by-side'
  },
  {
    id: 'formatter',
    name: 'Code Formatter',
    icon: 'Code2',
    description: 'Format XML, YAML, and more'
  },
  {
    id: 'base64',
    name: 'Base64',
    icon: 'Binary',
    description: 'Encode and decode Base64 strings'
  },
  {
    id: 'url',
    name: 'URL Encoder',
    icon: 'Link',
    description: 'Encode and decode URLs'
  },
  {
    id: 'jwt',
    name: 'JWT Debugger',
    icon: 'ShieldCheck',
    description: 'Decode and inspect JSON Web Tokens'
  },
  {
    id: 'timestamp',
    name: 'Timestamp',
    icon: 'Clock',
    description: 'Convert Unix timestamps to readable dates'
  },
  {
    id: 'case',
    name: 'Case Converter',
    icon: 'Type',
    description: 'Convert text between naming conventions'
  },
  {
    id: 'cron',
    name: 'Cron Parser',
    icon: 'Timer',
    description: 'Convert cron expressions to human-readable text'
  },
  {
    id: 'lorem',
    name: 'Lorem Ipsum',
    icon: 'FileText',
    description: 'Generate placeholder text for testing'
  },
  {
    id: 'pdf',
    name: 'PDF Generator',
    icon: 'FileDown',
    description: 'Generate PDF documents from text'
  }
];
