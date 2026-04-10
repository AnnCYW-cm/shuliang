"use client";

import { Loader2, Search } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TRACKS } from "@/lib/constants";

interface ResearchFormProps {
  inputLabel: string;
  inputPlaceholder: string;
  buttonLabel: string;
  loading: boolean;
  onSubmit: (data: { query: string; track: string | undefined }) => void;
}

export function ResearchForm({
  inputLabel,
  inputPlaceholder,
  buttonLabel,
  loading,
  onSubmit,
}: ResearchFormProps) {
  const [query, setQuery] = useState("");
  const [track, setTrack] = useState<string>("all");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSubmit({ query: query.trim(), track: track === "all" ? undefined : track });
  };

  return (
    <Card>
      <CardContent className="p-5">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-[1fr_180px]">
            <div className="space-y-2">
              <Label htmlFor="query">{inputLabel}</Label>
              <Input
                id="query"
                placeholder={inputPlaceholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                required
                minLength={2}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="track">赛道（可选）</Label>
              <Select value={track} onValueChange={setTrack}>
                <SelectTrigger id="track">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部</SelectItem>
                  {TRACKS.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.emoji} {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button type="submit" disabled={loading || !query.trim()}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                分析中...
              </>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                {buttonLabel}
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
