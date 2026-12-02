
import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { FileText, Image, Video, Music, Upload } from 'lucide-react';

interface FileUploadProps {
  onFileUpload: (files: File[]) => void;
  className?: string;
}

const getFileIcon = (fileType: string) => {
  if (fileType.startsWith('image/')) return <Image className="h-6 w-6" />;
  if (fileType.startsWith('video/')) return <Video className="h-6 w-6" />;
  if (fileType.startsWith('audio/')) return <Music className="h-6 w-6" />;
  return <FileText className="h-6 w-6" />;
};

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileUpload,
  className = ""
}) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    onFileUpload(acceptedFiles);
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
      'video/*': ['.mp4', '.webm', '.ogg'],
      'audio/*': ['.mp3', '.wav', '.ogg'],
      'application/pdf': ['.pdf'],
      'text/*': ['.txt', '.md']
    }
  });

  return (
    <div
      {...getRootProps()}
      className={`
        border-2 border-dashed rounded-lg p-6 text-center cursor-pointer
        transition-colors duration-200 ease-in-out
        ${isDragActive
          ? 'border-brand-500 bg-brand-100 dark:bg-brand-100/20'
          : 'border-border dark:border-border hover:border-border dark:hover:border-border'
        }
        ${className}
      `}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-3">
        <Upload className="h-8 w-8 text-muted-foreground" />
        {isDragActive ? (
          <p className="text-brand-600 font-medium">Drop the files here...</p>
        ) : (
          <div>
            <p className="text-muted-foreground dark:text-muted-foreground font-medium">
              Drag & drop files here, or click to select
            </p>
            <p className="text-sm text-muted-foreground dark:text-muted-foreground mt-1">
              Supports images, videos, audio, PDFs, and text files
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export const FilePreview: React.FC<{ file: File; onRemove?: () => void }> = ({
  file,
  onRemove
}) => {
  return (
    <div className="flex items-center gap-3 p-3 bg-secondary dark:bg-card rounded-lg">
      {getFileIcon(file.type)}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground dark:text-foreground truncate">
          {file.name}
        </p>
        <p className="text-xs text-muted-foreground dark:text-muted-foreground">
          {(file.size / 1024 / 1024).toFixed(2)} MB
        </p>
      </div>
      {onRemove && (
        <button
          onClick={onRemove}
          className="text-muted-foreground hover:text-red-500 transition-colors"
        >
          ×
        </button>
      )}
    </div>
  );
};
