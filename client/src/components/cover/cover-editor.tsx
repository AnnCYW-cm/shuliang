"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Plus, Trash2, Type } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

interface FabricCanvas {
  add: (obj: unknown) => void;
  remove: (obj: unknown) => void;
  renderAll: () => void;
  getActiveObject: () => unknown;
  on: (event: string, handler: () => void) => void;
  off: (event: string, handler: () => void) => void;
  toJSON: () => unknown;
  loadFromJSON: (json: unknown, callback: () => void) => void;
  toDataURL: (options: { format: string; multiplier: number }) => string;
  dispose: () => void;
  backgroundColor: string;
}

interface FabricText {
  set: (props: Record<string, unknown>) => void;
  text?: string;
  fontSize?: number;
  fill?: string;
}

interface CoverEditorProps {
  initialJson?: Record<string, unknown> | null;
  onSave?: (json: unknown) => void;
}

export function CoverEditor({ initialJson, onSave }: CoverEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricRef = useRef<FabricCanvas | null>(null);
  const [bgColor, setBgColor] = useState("#FFE4E1");
  const [textInput, setTextInput] = useState("");
  const [fontSize, setFontSize] = useState(48);
  const [textColor, setTextColor] = useState("#000000");
  const [activeText, setActiveText] = useState<FabricText | null>(null);

  useEffect(() => {
    let cancelled = false;
    let canvas: FabricCanvas | null = null;

    (async () => {
      const fabricModule = await import("fabric");
      const fabric = fabricModule;
      if (cancelled || !canvasRef.current) return;

      canvas = new fabric.Canvas(canvasRef.current, {
        width: 375,
        height: 500,
        backgroundColor: bgColor,
      }) as FabricCanvas;

      fabricRef.current = canvas;

      if (initialJson) {
        canvas.loadFromJSON(initialJson, () => canvas?.renderAll());
      }

      const onSelection = () => {
        const obj = canvas?.getActiveObject() as FabricText | null;
        setActiveText(obj);
      };
      canvas.on("selection:created", onSelection);
      canvas.on("selection:updated", onSelection);
      canvas.on("selection:cleared", () => setActiveText(null));
    })();

    return () => {
      cancelled = true;
      canvas?.dispose();
      fabricRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleBgChange = (color: string) => {
    setBgColor(color);
    if (fabricRef.current) {
      fabricRef.current.backgroundColor = color;
      fabricRef.current.renderAll();
    }
  };

  const handleAddText = async () => {
    if (!textInput.trim() || !fabricRef.current) return;
    const fabric = await import("fabric");
    const text = new fabric.Textbox(textInput, {
      left: 60,
      top: 200,
      fontSize,
      fill: textColor,
      width: 260,
      textAlign: "center",
      fontFamily: "Inter, sans-serif",
      fontWeight: "bold",
    });
    fabricRef.current.add(text);
    fabricRef.current.renderAll();
    setTextInput("");
  };

  const handleDeleteActive = () => {
    if (!fabricRef.current || !activeText) return;
    fabricRef.current.remove(activeText);
    fabricRef.current.renderAll();
    setActiveText(null);
  };

  const handleExport = () => {
    if (!fabricRef.current) return;
    const dataUrl = fabricRef.current.toDataURL({ format: "png", multiplier: 2 });
    const link = document.createElement("a");
    link.download = `cover-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
  };

  const handleSave = () => {
    if (!fabricRef.current || !onSave) return;
    onSave(fabricRef.current.toJSON());
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
      {/* Canvas */}
      <div className="space-y-3">
        <div className="flex justify-center rounded-lg border border-border bg-muted/30 p-4">
          <canvas ref={canvasRef} className="border border-border shadow-sm" />
        </div>
        <div className="flex gap-2">
          <Button onClick={handleExport} variant="outline" className="flex-1" size="sm">
            <Download className="mr-1.5 h-4 w-4" />
            导出 PNG
          </Button>
          {onSave && (
            <Button onClick={handleSave} className="flex-1" size="sm">
              保存到笔记
            </Button>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-4">
        <div className="rounded-lg border border-border bg-card p-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="bg-color">背景色</Label>
            <div className="flex gap-2">
              <input
                id="bg-color"
                type="color"
                value={bgColor}
                onChange={(e) => handleBgChange(e.target.value)}
                className="h-9 w-9 cursor-pointer rounded-md border border-border"
              />
              <Input
                value={bgColor}
                onChange={(e) => handleBgChange(e.target.value)}
                className="flex-1 font-mono text-xs uppercase"
              />
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-4 space-y-4">
          <h3 className="text-sm font-medium text-foreground">添加文字</h3>

          <div className="space-y-2">
            <Label htmlFor="text-input">文字内容</Label>
            <Input
              id="text-input"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="输入封面标题..."
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>字号</Label>
              <span className="text-xs text-muted-foreground">{fontSize}px</span>
            </div>
            <Slider
              min={16}
              max={120}
              step={1}
              value={[fontSize]}
              onValueChange={(v) => setFontSize(v[0])}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="text-color">文字颜色</Label>
            <div className="flex gap-2">
              <input
                id="text-color"
                type="color"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="h-9 w-9 cursor-pointer rounded-md border border-border"
              />
              <Input
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="flex-1 font-mono text-xs uppercase"
              />
            </div>
          </div>

          <Button
            onClick={handleAddText}
            disabled={!textInput.trim()}
            className="w-full"
            size="sm"
          >
            <Type className="mr-1.5 h-4 w-4" />
            添加文字
          </Button>
        </div>

        {activeText && (
          <div className="rounded-lg border border-border bg-card p-4">
            <Button
              onClick={handleDeleteActive}
              variant="outline"
              size="sm"
              className="w-full text-destructive hover:text-destructive"
            >
              <Trash2 className="mr-1.5 h-4 w-4" />
              删除选中元素
            </Button>
          </div>
        )}

        <div className="rounded-lg border border-dashed border-border bg-muted/30 p-3 text-xs text-muted-foreground">
          <div className="mb-1 flex items-center gap-1.5 font-medium">
            <Plus className="h-3 w-3" />
            操作提示
          </div>
          <ul className="space-y-0.5 pl-4 list-disc">
            <li>点击文字可拖动、缩放、旋转</li>
            <li>双击文字可直接编辑内容</li>
            <li>导出 2 倍分辨率 PNG 图片</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
