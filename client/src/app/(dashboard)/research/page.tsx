import Link from "next/link";
import { ArrowRight, Flame, TrendingUp, Users } from "lucide-react";

import { Header } from "@/components/layout/header";

const TOOLS = [
  {
    href: "/research/trending",
    icon: TrendingUp,
    title: "热门趋势",
    description: "分析关键词在小红书的热度走向、相关话题和内容方向",
  },
  {
    href: "/research/viral",
    icon: Flame,
    title: "爆款拆解",
    description: "拆解爆款笔记的标题套路、内容结构和封面规律",
  },
  {
    href: "/research/competitor",
    icon: Users,
    title: "竞品分析",
    description: "分析竞品账号的定位、内容风格和发布策略",
  },
];

export default function ResearchPage() {
  return (
    <div>
      <Header
        title="智能研究"
        description="基于 AI 联网搜索的小红书内容研究工具"
      />
      <div className="p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group rounded-lg border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-sm"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <tool.icon className="h-5 w-5" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-foreground">{tool.title}</h3>
                <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {tool.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
