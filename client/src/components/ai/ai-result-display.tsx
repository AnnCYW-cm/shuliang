"use client";

import { useState } from "react";
import { Check, Loader2, RotateCw, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { AIGenerateResponse } from "@/lib/types";

interface AIResultDisplayProps {
  result: AIGenerateResponse;
  onRegenerateTitles: () => void;
  onRegenerateBody: (selectedTitle: string) => void;
  onSave: (selectedTitle: string) => void;
  regenerating: "titles" | "body" | null;
  saving: boolean;
}

export function AIResultDisplay({
  result,
  onRegenerateTitles,
  onRegenerateBody,
  onSave,
  regenerating,
  saving,
}: AIResultDisplayProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedTitle = result.titles[selectedIndex];

  return (
    <div className="space-y-4">
      {/* Titles */}
      <Card>
        <CardContent className="space-y-3 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-foreground">候选标题</h3>
            <Button
              size="sm"
              variant="ghost"
              onClick={onRegenerateTitles}
              disabled={regenerating !== null}
            >
              {regenerating === "titles" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <RotateCw className="h-3.5 w-3.5" />
              )}
              <span className="ml-1.5 text-xs">重新生成</span>
            </Button>
          </div>
          <div className="space-y-2">
            {result.titles.map((title, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-md border p-3 text-left text-sm transition-all",
                  idx === selectedIndex
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/30"
                )}
              >
                <div
                  className={cn(
                    "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                    idx === selectedIndex
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-muted-foreground/30"
                  )}
                >
                  {idx === selectedIndex && <Check className="h-3 w-3" />}
                </div>
                <span className="flex-1 text-foreground">{title}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Body */}
      <Card>
        <CardContent className="space-y-3 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-foreground">正文</h3>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onRegenerateBody(selectedTitle)}
              disabled={regenerating !== null}
            >
              {regenerating === "body" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <RotateCw className="h-3.5 w-3.5" />
              )}
              <span className="ml-1.5 text-xs">重新生成</span>
            </Button>
          </div>
          <div className="whitespace-pre-wrap rounded-md bg-muted/50 p-4 text-sm leading-relaxed text-foreground">
            {result.body}
          </div>
        </CardContent>
      </Card>

      {/* Tags */}
      <Card>
        <CardContent className="space-y-3 p-5">
          <h3 className="text-sm font-medium text-foreground">标签</h3>
          <div className="flex flex-wrap gap-2">
            {result.tags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
              >
                #{tag}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Cover suggestion */}
      {result.cover_suggestion && (
        <Card>
          <CardContent className="space-y-2 p-5">
            <h3 className="text-sm font-medium text-foreground">封面建议</h3>
            <p className="text-sm text-muted-foreground">
              {result.cover_suggestion}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Save */}
      <Button
        onClick={() => onSave(selectedTitle)}
        disabled={saving}
        className="w-full"
        size="lg"
      >
        {saving ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            保存中...
          </>
        ) : (
          <>
            <Save className="mr-2 h-4 w-4" />
            保存为草稿
          </>
        )}
      </Button>
    </div>
  );
}
