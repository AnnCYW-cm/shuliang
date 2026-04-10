"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { contentApi } from "@/lib/api";
import type { Content } from "@/lib/types";

const CoverEditor = dynamic(
  () => import("@/components/cover/cover-editor").then((m) => m.CoverEditor),
  { ssr: false, loading: () => <Skeleton className="h-[600px] w-full" /> }
);

export default function CoverEditorPage() {
  const params = useParams();
  const id = params.id as string;
  const [content, setContent] = useState<Content | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await contentApi.get(id);
        setContent(data);
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "加载失败");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleSave = async (json: unknown) => {
    try {
      await contentApi.update(id, {
        cover_canvas_json: json as Record<string, unknown>,
      });
      toast.success("封面已保存");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "保存失败");
    }
  };

  return (
    <div>
      <Header
        title={content ? `封面设计 — ${content.title}` : "封面设计"}
        action={
          <Button asChild variant="ghost" size="sm">
            <Link href={content ? `/content/${id}` : "/content"}>
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              返回
            </Link>
          </Button>
        }
      />
      <div className="p-6">
        {loading ? (
          <Skeleton className="h-[600px] w-full" />
        ) : (
          <CoverEditor
            initialJson={content?.cover_canvas_json}
            onSave={handleSave}
          />
        )}
      </div>
    </div>
  );
}
