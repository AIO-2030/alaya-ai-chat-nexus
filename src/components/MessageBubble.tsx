
import React from 'react';
import { ChatMessage } from '../types/chat';
import { JSONViewer } from './JSONViewer';
import { FilePreview } from './FileUpload';
import { Button } from '@/components/ui/button';
import { Download, Play, Info, Bot, User } from 'lucide-react';

interface MessageBubbleProps {
  message: ChatMessage;
  onExecuteJsonRpc?: (method: string, params: any) => void;
  className?: string;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  onExecuteJsonRpc,
  className = ""
}) => {
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';

  const renderContent = () => {
    switch (message.type) {
      case 'json':
        try {
          const jsonData = JSON.parse(message.content);
          return (
            <JSONViewer
              data={jsonData}
              onExecute={onExecuteJsonRpc}
            />
          );
        } catch {
          return <pre className="whitespace-pre-wrap text-sm">{message.content}</pre>;
        }

      case 'audio':
        return (
          <div className="flex items-center gap-3 p-4 bg-secondary/40 backdrop-blur-sm rounded-xl border border-border">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Play className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <span className="text-sm font-medium text-foreground">Audio message</span>
              {message.metadata?.audioUrl && (
                <audio controls className="mt-2 w-full max-w-xs">
                  <source src={message.metadata.audioUrl} type="audio/webm" />
                </audio>
              )}
            </div>
          </div>
        );

      case 'video':
        return (
          <div className="max-w-md">
            {message.metadata?.videoUrl && (
              <video controls className="w-full rounded-xl border border-border">
                <source src={message.metadata.videoUrl} type="video/mp4" />
              </video>
            )}
            {message.content && (
              <p className="mt-3 text-sm text-foreground/80">{message.content}</p>
            )}
          </div>
        );

      case 'file':
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-4 bg-secondary/40 backdrop-blur-sm rounded-xl border border-border">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Download className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-foreground">
                  {message.metadata?.fileName || 'File'}
                </div>
                <div className="text-xs text-muted-foreground">
                  {((message.metadata?.fileSize || 0) / 1024 / 1024).toFixed(2)} MB
                </div>
              </div>
              <Button size="sm" variant="outline" className="bg-secondary/60 border-border text-foreground/80 hover:bg-secondary/80">
                Download
              </Button>
            </div>
            {message.content && (
              <p className="text-sm text-foreground/80">{message.content}</p>
            )}
          </div>
        );

      default:
        return (
          <div className="space-y-3">
            <div className="prose prose-sm max-w-none text-inherit prose-p:text-inherit prose-strong:text-inherit">
              <p className="whitespace-pre-wrap text-foreground/90 leading-relaxed">{message.content}</p>
            </div>
            
            {message.metadata?.alignmentExplanation && (
              <div className="mt-4 p-4 bg-secondary rounded-xl border border-border">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Info className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h5 className="text-sm font-semibold text-brand-600 mb-2">
                      Alignment Analysis
                    </h5>
                    <p className="text-sm text-brand-600/80 leading-relaxed">
                      {message.metadata.alignmentExplanation}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
    }
  };

  if (isSystem) {
    return (
      <div className={`flex justify-center mb-6 ${className}`}>
        <div className="px-4 py-2 bg-secondary/40 backdrop-blur-sm rounded-full text-sm text-muted-foreground border border-border">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6 ${className}`}>
      <div className="flex items-start gap-3 max-w-[75%]">
        {!isUser && (
          <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1 text-secondary-foreground">
            <Bot className="h-4 w-4" />
          </div>
        )}
        
        <div
          className={`
            px-5 py-4 rounded-2xl shadow-sm
            ${isUser
              ? 'bg-primary border border-primary rounded-br-md text-primary-foreground'
              : 'bg-warm-200 border border-warm-300 rounded-bl-md text-brand-900'
            }
          `}
        >
          {renderContent()}
          
          <div className={`text-xs mt-3 flex items-center gap-2 ${isUser ? 'text-primary-foreground/80' : 'text-brand-700'}`}>
            <span>
              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            {message.metadata?.traceId && (
              <>
                <span>•</span>
                <span>ID: {message.metadata.traceId.slice(0, 8)}</span>
              </>
            )}
          </div>
        </div>

        {isUser && (
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <User className="h-4 w-4 text-primary-foreground" />
          </div>
        )}
      </div>
    </div>
  );
};
