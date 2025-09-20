export interface AITool {
  id: string;
  name: string;
  description: string;
  category: string;
  status: 'available' | 'installing' | 'running' | 'error';
  version?: string;
  githubUrl?: string;
  capabilities: string[];
}

export interface PromptTemplate {
  id: string;
  title: string;
  category: string;
  prompt: string;
  parameters: string[];
}

export interface WorkflowStep {
  id: string;
  tool: string;
  action: string;
  parameters: Record<string, any>;
  status: 'pending' | 'running' | 'completed' | 'error';
}

export interface AIWorkflow {
  id: string;
  name: string;
  description: string;
  steps: WorkflowStep[];
  status: 'idle' | 'running' | 'completed' | 'error';
}