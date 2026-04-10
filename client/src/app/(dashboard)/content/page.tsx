'use client';

import { Header } from '@/components/layout/header';
import { ContentList } from '@/components/content/content-list';

export default function ContentPage() {
  return (
    <div>
      <Header title="内容管理" description="管理和发布你的小红书内容" />
      <div className="p-8">
        <ContentList />
      </div>
    </div>
  );
}
