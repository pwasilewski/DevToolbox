export type ToolId = 'json' | 'diff' | 'formatter' | 'base64' | 'url' | 'jwt' | 'timestamp' | 'case' | 'cron' | 'lorem' | 'pdf';

export interface Tool {
  id: ToolId;
  name: string;
  icon: string;
  description: string;
}
