'use client';

import { useState } from 'react';
import { Check, RefreshCw, Loader2, Image, FileText, LayoutGrid, X, Plus, Copy, Undo2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { aiApi } from '@/lib/api';
import { SlidePreview } from '@/components/ai/slide-preview';
import type { AIGenerateResponse, Track, Style } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface AIResultDisplayProps {
  result: AIGenerateResponse;
  topic: string;
  track: Track;
  style: Style;
  onConfirm: (data: { title: string; body: string; tags: string[] }) => void;
}

export function AIResultDisplay({
  result,
  topic,
  track,
  style,
  onConfirm,
}: AIResultDisplayProps) {
  const { toast } = useToast();
  const [selectedTitle, setSelectedTitle] = useState<string>(result.titles[0] || '');
  const [editingTitle, setEditingTitle] = useState(false);
  const [body, setBody] = useState(result.body);
  const [tags, setTags] = useState(result.tags);
  const [newTag, setNewTag] = useState('');
  const [refreshingTitles, setRefreshingTitles] = useState(false);
  const [refreshingBody, setRefreshingBody] = useState(false);
  const [titles, setTitles] = useState(result.titles);
  const [titlesHistory, setTitlesHistory] = useState<{ titles: string[]; selected: string }[]>([]);
  const [bodyHistory, setBodyHistory] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'text' | 'slides'>(result.slides?.length ? 'slides' : 'text');

  const handleRefreshTitles = async () => {
    setRefreshingTitles(true);
    try {
      setTitlesHistory((prev) => [...prev, { titles, selected: selectedTitle }]);
      const res = await aiApi.regenerateTitles({ topic, track, style });
      setTitles(res.titles);
      setSelectedTitle(res.titles[0] || '');
    } catch (e: any) {
      setTitlesHistory((prev) => prev.slice(0, -1));
      toast({ title: '重新生成失败', description: e.message, variant: 'destructive' });
    } finally {
      setRefreshingTitles(false);
    }
  };

  const handleUndoTitles = () => {
    const prev = titlesHistory[titlesHistory.length - 1];
    if (!prev) return;
    setTitles(prev.titles);
    setSelectedTitle(prev.selected);
    setTitlesHistory((h) => h.slice(0, -1));
  };

  const handleRefreshBody = async () => {
    if (!selectedTitle) return;
    setRefreshingBody(true);
    try {
      setBodyHistory((prev) => [...prev, body]);
      const res = await aiApi.regenerateBody({ title: selectedTitle, topic, track, style });
      setBody(res.body);
    } catch (e: any) {
      setBodyHistory((prev) => prev.slice(0, -1));
      toast({ title: '重新生成失败', description: e.message, variant: 'destructive' });
    } finally {
      setRefreshingBody(false);
    }
  };

  const handleUndoBody = () => {
    const prev = bodyHistory[bodyHistory.length - 1];
    if (prev === undefined) return;
    setBody(prev);
    setBodyHistory((h) => h.slice(0, -1));
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const addTag = () => {
    const t = newTag.trim().replace(/^#/, '');
    if (t && !tags.includes(t)) {
      setTags([...tags, t]);
    }
    setNewTag('');
  };

  const copyToClipboard = (text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      return navigator.clipboard.writeText(text);
    }
    const textarea = document.createElement('textarea');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.value = text;
    document.body.appendChild(textarea);
    try { textarea.select(); document.execCommand('copy'); } finally { document.body.removeChild(textarea); }
    return Promise.resolve();
  };

  const handleCopyTitle = () => {
    copyToClipboard(selectedTitle).then(() => {
      toast({ title: '标题已复制', description: '粘贴到小红书标题栏' });
    });
  };

  const handleCopyBody = () => {
    const tagsStr = tags.map(t => `#${t}`).join(' ');
    const fullBody = tagsStr ? `${body}\n\n${tagsStr}` : body;
    copyToClipboard(fullBody).then(() => {
      toast({ title: '正文+标签已复制', description: '粘贴到小红书正文区' });
    });
  };

  return (
    <div className="space-y-4">
      {/* Title Selection + Edit */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">选择标题</CardTitle>
          <div className="flex items-center gap-1">
            {titlesHistory.length > 0 && (
              <Button variant="ghost" size="sm" onClick={handleUndoTitles} title="撤销">
                <Undo2 className="h-4 w-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRefreshTitles}
              disabled={refreshingTitles}
            >
              {refreshingTitles ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
              <span className="ml-1">换一批</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          {titles.map((title, i) => (
            <button
              key={i}
              onClick={() => setSelectedTitle(title)}
              className={`w-full rounded-lg border p-3 text-left text-sm transition-colors ${
                selectedTitle === title
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                {selectedTitle === title && <Check className="h-4 w-4 text-indigo-500 shrink-0" />}
                <span>{title}</span>
              </div>
            </button>
          ))}
          {/* Editable selected title */}
          <div className="pt-2 border-t mt-3">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-gray-400">当前标题（可直接编辑）</p>
              <Button variant="ghost" size="sm" onClick={handleCopyTitle} className="h-6 px-2 text-xs text-gray-400 hover:text-gray-600">
                <Copy className="h-3 w-3 mr-1" />复制标题
              </Button>
            </div>
            {editingTitle ? (
              <div className="flex gap-2">
                <Input
                  value={selectedTitle}
                  onChange={(e) => setSelectedTitle(e.target.value)}
                  className="flex-1 text-sm"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && setEditingTitle(false)}
                />
                <Button size="sm" variant="outline" onClick={() => setEditingTitle(false)}>
                  完成
                </Button>
              </div>
            ) : (
              <div
                onClick={() => setEditingTitle(true)}
                className="cursor-text rounded-lg border border-dashed border-gray-300 p-3 text-sm text-gray-700 hover:border-indigo-400 hover:bg-indigo-50/50 transition-colors"
              >
                {selectedTitle}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Content Preview - Text / Slides toggle */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-0.5">
            {result.slides?.length ? (
              <button
                onClick={() => setViewMode('slides')}
                className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'slides' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                图文卡片
              </button>
            ) : null}
            <button
              onClick={() => setViewMode('text')}
              className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'text' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              纯文本
            </button>
          </div>
          <div className="flex items-center gap-1">
            {viewMode === 'text' && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopyBody}
              >
                <Copy className="h-4 w-4" />
              </Button>
            )}
            {bodyHistory.length > 0 && (
              <Button variant="ghost" size="sm" onClick={handleUndoBody} title="撤销">
                <Undo2 className="h-4 w-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRefreshBody}
              disabled={refreshingBody}
            >
              {refreshingBody ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
              <span className="ml-1">重新生成</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {viewMode === 'slides' && result.slides?.length ? (
            <SlidePreview slides={result.slides} title={selectedTitle} tags={tags} />
          ) : (
            <Textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="min-h-[300px] text-sm leading-relaxed font-sans"
              placeholder="AI 生成的正文..."
            />
          )}
        </CardContent>
      </Card>

      {/* Tags - Editable */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">推荐标签</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="pr-1 gap-1 cursor-default"
              >
                #{tag}
                <button
                  onClick={() => removeTag(tag)}
                  className="ml-0.5 rounded-full p-0.5 hover:bg-gray-300/50 transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              placeholder="添加标签..."
              className="flex-1 h-8 text-sm"
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
            />
            <Button size="sm" variant="outline" onClick={addTag} className="h-8 px-3">
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Cover Suggestion */}
      {result.cover_suggestion && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Image className="h-4 w-4" />
              封面建议
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">{result.cover_suggestion}</p>
          </CardContent>
        </Card>
      )}

      {/* Confirm Button */}
      <Button
        onClick={() => onConfirm({ title: selectedTitle, body, tags })}
        className="w-full bg-indigo-600 hover:bg-indigo-700"
      >
        <Check className="mr-2 h-4 w-4" />
        使用此内容，进入编辑
      </Button>
    </div>
  );
}
