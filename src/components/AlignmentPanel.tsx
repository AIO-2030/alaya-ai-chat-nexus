
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatSession } from '../types/chat';
import { ExternalLink, Globe, Database, Brain, Zap } from 'lucide-react';

interface AlignmentPanelProps {
  session: ChatSession;
  className?: string;
}

interface ProductCard {
  logo: React.ReactNode;
  title: string;
  subtitle: string;
  link: string;
  gradient: string;
  iconColor: string;
}

export const AlignmentPanel: React.FC<AlignmentPanelProps> = ({
  session,
  className = ""
}) => {
  const productCards: ProductCard[] = [
    {
      logo: <Brain className="h-7 w-7" />,
      title: "AIO Core",
      subtitle: "Advanced AI orchestration platform providing unified access to multiple AI models with intelligent routing and optimization capabilities.",
      link: "https://aio-core.com",
      gradient: "from-brand-300/30 to-brand-600/30 border-brand-500/50",
      iconColor: "text-brand-600"
    },
    {
      logo: <Database className="h-7 w-7" />,
      title: "AIO Index",
      subtitle: "Powerful vector database and semantic search engine designed for AI applications with real-time indexing and retrieval.",
      link: "https://aio-index.com",
      gradient: "from-brand-400/30 to-pink-500/30 border-brand-300/50",
      iconColor: "text-brand-700"
    },
    {
      logo: <Zap className="h-7 w-7" />,
      title: "AIO MCP",
      subtitle: "Model Context Protocol implementation enabling seamless communication between AI models and external systems.",
      link: "https://aio-mcp.com",
      gradient: "from-green-500/30 to-emerald-500/30 border-green-400/50",
      iconColor: "text-green-300"
    },
    {
      logo: <Globe className="h-7 w-7" />,
      title: "AIO Gateway",
      subtitle: "High-performance API gateway for AI services with load balancing, caching, and comprehensive monitoring tools.",
      link: "https://aio-gateway.com",
      gradient: "from-orange-500/30 to-red-500/30 border-orange-400/50",
      iconColor: "text-orange-300"
    }
  ];

  return (
    <div className={`w-full backdrop-blur-xl border border-border flex flex-col ${className}`}>
      <div className="p-6 border-b border-border bg-gradient-to-r from-white/10 to-white/15 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-brand-300 to-brand-600 rounded-xl flex items-center justify-center shadow-lg">
            <Brain className="h-5 w-5 text-foreground" />
          </div>
          <h3 className="text-xl font-bold text-foreground">
            AIO-MCP Products
          </h3>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {productCards.map((product, index) => (
            <Card 
              key={index}
              className={`bg-gradient-to-br ${product.gradient} backdrop-blur-md border-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-white/10 group relative overflow-hidden`}
            >
              {/* Subtle animated background */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:animate-pulse"></div>
              
              <CardHeader className="pb-4 relative z-10">
                <CardTitle className="text-lg flex items-center gap-4 text-foreground font-bold">
                  <div className={`${product.iconColor} p-2 bg-secondary/80 rounded-lg backdrop-blur-sm`}>
                    {product.logo}
                  </div>
                  <span className="text-xl">{product.title}</span>
                  <div className="ml-auto">
                    <div className="w-3 h-3 bg-card/80 rounded-full animate-pulse shadow-sm"></div>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5 relative z-10">
                <p className="text-base text-foreground/95 leading-relaxed font-medium bg-background/20 p-4 rounded-lg backdrop-blur-sm">
                  {product.subtitle}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-secondary/80 border-border text-foreground hover:bg-secondary/90 hover:border-border backdrop-blur-sm transition-all duration-300 hover:scale-105 font-semibold text-base py-3 shadow-lg hover:shadow-xl"
                  onClick={() => window.open(product.link, '_blank')}
                >
                  <ExternalLink className="h-5 w-5 mr-3" />
                  Visit Project
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};
