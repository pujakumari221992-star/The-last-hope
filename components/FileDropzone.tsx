
import React, { useState, useRef, useCallback } from 'react';
import { UploadCloudIcon } from './icons';

interface FileDropzoneProps {
  onFilesSelected: (files: File[]) => void;
}

export const FileDropzone: React.FC<FileDropzoneProps> = ({ onFilesSelected }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles && droppedFiles.length > 0) {
      onFilesSelected(droppedFiles);
    }
  }, [onFilesSelected]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length > 0) {
      onFilesSelected(selectedFiles);
    }
  }, [onFilesSelected]);
  
  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const baseClasses = "relative flex flex-col items-center justify-center w-full p-8 text-center border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300 ease-in-out";
  const inactiveClasses = "border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700";
  const activeClasses = "border-blue-500 bg-blue-50 dark:bg-blue-900/50";

  return (
    <div
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`${baseClasses} ${isDragOver ? activeClasses : inactiveClasses}`}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className={`p-3 rounded-full transition-colors ${isDragOver ? 'bg-blue-100 dark:bg-blue-900' : 'bg-slate-200 dark:bg-slate-700'}`}>
          <UploadCloudIcon className={`w-10 h-10 transition-colors ${isDragOver ? 'text-blue-600 dark:text-blue-300' : 'text-slate-500 dark:text-slate-400'}`} />
        </div>
        <p className="text-lg font-semibold text-slate-700 dark:text-slate-200">
          Drag & drop files here
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          or <span className="font-semibold text-blue-600 dark:text-blue-400">click to browse</span>
        </p>
      </div>
    </div>
  );
};
