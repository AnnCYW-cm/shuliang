'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { contentApi } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

interface CopyButtonProps {
  contentId: string;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
}

export function CopyButton({ contentId, variant = 'outline', size = 'default' }: CopyButtonProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      const data = await contentApi.getCopyData(contentId);
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(data.full_text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = data.full_text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      toast({ title: '正文+标签已复制', description: '粘贴到小红书正文区，标题请单独复制到标题栏' });
      setTimeout(() => setCopied(false), 2000);
    } catch (e: any) {
      toast({ title: '复制失败', description: e.message, variant: 'destructive' });
    }
  };

  return (
    <Button variant={variant} size={size} onClick={handleCopy}>
      {copied ? (
        <>
          <Check className="mr-2 h-4 w-4 text-green-500" />
          已复制
        </>
      ) : (
        <>
          <Copy className="mr-2 h-4 w-4" />
          一键复制
        </>
      )}
    </Button>
  );
}
