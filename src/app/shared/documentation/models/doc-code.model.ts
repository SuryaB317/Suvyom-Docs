export type DocCodeLanguage =
  | 'typescript'
  | 'html'
  | 'scss'
  | 'css'
  | 'javascript'
  | 'json'
  | 'bash'
  | 'text';

export interface DocCodeFile {
  fileName: string;
  language: DocCodeLanguage;
  code: string;
}

export interface DocCodeGroup {
  id: string;
  label: string;
  description?: string;
  files: DocCodeFile[];
  defaultFile?: string;
}

export interface DocCodeVariant {
  id: string;
  label: string;
  description?: string;
  codeGroups: DocCodeGroup[];
}
