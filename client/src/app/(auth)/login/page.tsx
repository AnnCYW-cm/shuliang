'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const IS_DEMO = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (IS_DEMO) {
      router.push('/dashboard');
      return;
    }

    setLoading(true);
    const { createClient } = await import('@/lib/supabase/client');
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      toast({ title: '登录失败', description: error.message, variant: 'destructive' });
      setLoading(false);
      return;
    }

    router.push('/dashboard');
  };

  const handleDemoLogin = () => {
    router.push('/dashboard');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50/50 via-white to-violet-50/50 px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white text-2xl font-bold shadow-lg shadow-indigo-500/20">
            W
          </div>
          <h1 className="text-xl font-bold text-gray-900">Wootile Redbook</h1>
          <p className="mt-1 text-sm text-gray-400">AI 驱动的小红书内容创作工作台</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-gray-200/60 bg-white p-6 shadow-xl shadow-gray-200/40">
          {IS_DEMO && (
            <div className="mb-5">
              <Button
                onClick={handleDemoLogin}
                className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 h-11 text-sm font-medium shadow-lg shadow-indigo-500/20"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                Demo 模式体验
              </Button>
              <p className="mt-2.5 text-center text-[11px] text-gray-400">
                无需注册，使用模拟数据体验全部功能
              </p>
              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-gray-100" />
                <span className="text-[11px] text-gray-300">或账号登录</span>
                <div className="h-px flex-1 bg-gray-100" />
              </div>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-xs text-gray-500">邮箱</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required={!IS_DEMO}
                className="mt-1.5 h-10"
              />
            </div>
            <div>
              <Label htmlFor="password" className="text-xs text-gray-500">密码</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="输入密码"
                required={!IS_DEMO}
                className="mt-1.5 h-10"
              />
            </div>
            <Button type="submit" className="w-full h-10 bg-indigo-600 hover:bg-indigo-700 text-sm" disabled={loading}>
              {loading ? '登录中...' : '登录'}
            </Button>
          </form>

          <p className="mt-5 text-center text-xs text-gray-400">
            还没有账号？{' '}
            <Link href="/register" className="text-indigo-600 hover:text-indigo-700 font-medium">
              注册
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
