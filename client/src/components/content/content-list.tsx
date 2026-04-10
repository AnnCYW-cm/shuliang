'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { Plus, Search, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ContentCard } from './content-card';
import { contentApi } from '@/lib/api';
import { TRACKS } from '@/lib/constants';
import type { Content } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export function ContentList() {
  const { toast } = useToast();
  const [contents, setContents] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [trackFilter, setTrackFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Content | null>(null);
  const [deleting, setDeleting] = useState(false);
  const deleteConfirmRef = useRef<HTMLButtonElement>(null);

  // Delete modal: Escape key + scroll lock + auto-focus
  useEffect(() => {
    if (!deleteTarget) return;
    document.body.style.overflow = 'hidden';
    deleteConfirmRef.current?.focus();
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDeleteTarget(null);
    };
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [deleteTarget]);

  const fetchContents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await contentApi.list({
        page,
        status: statusFilter !== 'all' ? statusFilter : undefined,
        track: trackFilter !== 'all' ? trackFilter : undefined,
        search: search || undefined,
      });
      setContents(res.items);
      setTotal(res.total);
    } catch (e: any) {
      toast({ title: '加载失败', description: e.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter, trackFilter, search]);

  useEffect(() => {
    fetchContents();
  }, [fetchContents]);

  const handleDeleteRequest = (id: string) => {
    const target = contents.find(c => c.id === id);
    if (target) setDeleteTarget(target);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    // Optimistic: remove from list immediately
    const prevContents = contents;
    const prevTotal = total;
    setContents(contents.filter(c => c.id !== deleteTarget.id));
    setTotal(t => t - 1);
    setDeleteTarget(null);
    try {
      await contentApi.delete(deleteTarget.id);
      toast({ title: '删除成功' });
    } catch (e: any) {
      // Rollback on error
      setContents(prevContents);
      setTotal(prevTotal);
      toast({ title: '删除失败', description: e.message, variant: 'destructive' });
    } finally {
      setDeleting(false);
    }
  };

  const handleCopy = async (id: string) => {
    try {
      const data = await contentApi.getCopyData(id);
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(data.full_text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        textarea.style.pointerEvents = 'none';
        textarea.value = data.full_text;
        document.body.appendChild(textarea);
        try {
          textarea.select();
          document.execCommand('copy');
        } finally {
          document.body.removeChild(textarea);
        }
      }
      toast({ title: '正文+标签已复制', description: '粘贴到小红书正文区，标题请单独复制到标题栏' });
    } catch (e: any) {
      toast({ title: '复制失败', description: e.message, variant: 'destructive' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setDeleteTarget(null)}
          role="dialog"
          aria-modal="true"
          aria-label="确认删除"
        >
          <div
            className="mx-4 w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900">确认删除</h3>
                <p className="text-sm text-gray-500">此操作不可撤销</p>
              </div>
            </div>
            <p className="mb-5 text-sm text-gray-600 bg-gray-50 rounded-lg p-3 line-clamp-2">
              {deleteTarget.title}
            </p>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setDeleteTarget(null)}>
                取消
              </Button>
              <Button
                ref={deleteConfirmRef}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                onClick={handleDeleteConfirm}
                disabled={deleting}
              >
                {deleting ? '删除中...' : '确认删除'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-300" />
          <Input
            placeholder="搜索标题或正文..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="pl-10 h-11 text-sm bg-white rounded-xl border-gray-200"
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
          <SelectTrigger className="w-[130px] h-11 text-sm bg-white rounded-xl border-gray-200">
            <SelectValue placeholder="状态" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部状态</SelectItem>
            <SelectItem value="draft">草稿</SelectItem>
            <SelectItem value="ready">待发布</SelectItem>
            <SelectItem value="published">已发布</SelectItem>
          </SelectContent>
        </Select>
        <Select value={trackFilter} onValueChange={(v) => { setTrackFilter(v); setPage(1); }}>
          <SelectTrigger className="w-[130px] h-11 text-sm bg-white rounded-xl border-gray-200">
            <SelectValue placeholder="赛道" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部赛道</SelectItem>
            {TRACKS.map((t) => (
              <SelectItem key={t.value} value={t.value}>
                {t.emoji} {t.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Link href="/content/new">
          <Button className="bg-indigo-600 hover:bg-indigo-700 shadow-sm h-11 px-5 rounded-xl">
            <Plus className="mr-2 h-4 w-4" />
            AI 创作
          </Button>
        </Link>
      </div>

      {/* Content Grid */}
      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-52 animate-pulse rounded-2xl bg-gray-100/60" />
          ))}
        </div>
      ) : contents.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white py-20 text-gray-400">
          <p className="text-base mb-5">还没有内容</p>
          <Link href="/content/new">
            <Button className="bg-indigo-600 hover:bg-indigo-700 px-5">
              <Plus className="mr-2 h-4 w-4" />
              开始 AI 创作
            </Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {contents.map((c) => (
              <ContentCard
                key={c.id}
                content={c}
                onDelete={handleDeleteRequest}
                onCopy={handleCopy}
              />
            ))}
          </div>
          {total > 20 && (
            <div className="flex justify-center gap-3 pt-6">
              <Button
                variant="outline"
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
              >
                上一页
              </Button>
              <span className="flex items-center text-sm text-gray-400">
                第 {page} 页 / 共 {Math.ceil(total / 20)} 页
              </span>
              <Button
                variant="outline"
                disabled={page * 20 >= total}
                onClick={() => setPage((p) => p + 1)}
              >
                下一页
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
