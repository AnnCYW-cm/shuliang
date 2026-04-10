"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CalendarDays,
  FileText,
  LayoutDashboard,
  Moon,
  Search,
  Sparkles,
  Sun,
  TrendingUp,
  Users,
  Flame,
} from "lucide-react";
import { useTheme } from "next-themes";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

const NAV_ITEMS = [
  { href: "/dashboard", label: "工作台", icon: LayoutDashboard, shortcut: "G D" },
  { href: "/content/new", label: "AI 创作", icon: Sparkles, shortcut: "G N" },
  { href: "/content", label: "内容管理", icon: FileText, shortcut: "G C" },
  { href: "/content/calendar", label: "发布日历", icon: CalendarDays, shortcut: "G K" },
  { href: "/research", label: "智能研究", icon: Search, shortcut: "G R" },
];

const RESEARCH_ITEMS = [
  { href: "/research/trending", label: "热门趋势分析", icon: TrendingUp },
  { href: "/research/viral", label: "爆款拆解", icon: Flame },
  { href: "/research/competitor", label: "竞品分析", icon: Users },
];

export function CommandPalette() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [keys, setKeys] = useState<string>("");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      // Cmd+K / Ctrl+K
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }

      // Skip if focus is in an input or textarea
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      // Two-key shortcuts: G D, G C, etc.
      if (e.key === "g") {
        setKeys("g");
        setTimeout(() => setKeys(""), 1000);
        return;
      }

      if (keys === "g") {
        const route = {
          d: "/dashboard",
          n: "/content/new",
          c: "/content",
          k: "/content/calendar",
          r: "/research",
        }[e.key];
        if (route) {
          e.preventDefault();
          router.push(route);
        }
        setKeys("");
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [keys, router]);

  const go = (path: string) => {
    setOpen(false);
    router.push(path);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="输入命令或搜索..." />
      <CommandList>
        <CommandEmpty>未找到结果</CommandEmpty>

        <CommandGroup heading="导航">
          {NAV_ITEMS.map((item) => (
            <CommandItem
              key={item.href}
              onSelect={() => go(item.href)}
              className="flex items-center gap-2"
            >
              <item.icon className="h-4 w-4 text-muted-foreground" />
              <span>{item.label}</span>
              <kbd className="ml-auto text-[10px] font-mono text-muted-foreground">
                {item.shortcut}
              </kbd>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="研究工具">
          {RESEARCH_ITEMS.map((item) => (
            <CommandItem
              key={item.href}
              onSelect={() => go(item.href)}
              className="flex items-center gap-2"
            >
              <item.icon className="h-4 w-4 text-muted-foreground" />
              <span>{item.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="主题">
          <CommandItem
            onSelect={() => {
              setTheme(theme === "dark" ? "light" : "dark");
              setOpen(false);
            }}
            className="flex items-center gap-2"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Moon className="h-4 w-4 text-muted-foreground" />
            )}
            <span>切换到{theme === "dark" ? "浅色" : "暗色"}模式</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
