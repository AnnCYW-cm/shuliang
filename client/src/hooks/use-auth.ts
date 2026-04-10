'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const IS_DEMO = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

interface SimpleUser {
  email?: string | null;
}

export function useAuth() {
  const [user, setUser] = useState<SimpleUser | null>(IS_DEMO ? { email: 'demo@shulianggongfang.com' } : null);
  const [loading, setLoading] = useState(!IS_DEMO);
  const router = useRouter();

  useEffect(() => {
    if (IS_DEMO) return;

    let subscription: { unsubscribe: () => void } | null = null;

    const init = async () => {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);

      const { data: { subscription: sub } } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
        setLoading(false);
      });
      subscription = sub;
    };
    init();

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    if (IS_DEMO) {
      router.push('/login');
      return;
    }
    const { createClient } = await import('@/lib/supabase/client');
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
  };

  return { user, loading, signOut };
}
