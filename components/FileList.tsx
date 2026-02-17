
import React from 'react';
import { formatFileSize } from '../utils/formatFileSize';
import { FileTypeIcon, XIcon } from './icons';

interface FileListProps {
  files: File[];
  onRemoveFile: (file: File) => void;
}

export const FileList: React.FC<FileListProps> = ({ files, onRemoveFile }) => {
  if (files.length === 0) {
    return null;
  }

  return (
    <ul className="divide-y divide-slate-200 dark:divide-slate-700">
      {files.map((file, index) => (
        <li key={`${file.name}-${file.lastModified}`} className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/75 transition-colors">
          <div className="flex items-center min-w-0">
            <FileTypeIcon mimeType={file.type} className="w-10 h-10 flex-shrink-0 mr-4" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-white truncate" title={file.name}>
                {file.name}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {formatFileSize(file.size)}
              </p>
            </div>
          </div>
          <button
            onClick={() => onRemoveFile(file)}
            className="ml-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200 dark:hover:text-slate-200 dark:hover:bg-slate-700 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-800"
            aria-label={`Remove ${file.name}`}
          >
            <XIcon className="w-5 h-5" />
          </button>
        </li>
      ))}
    </ul>
  );
};
