'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Type, Palette } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CoverEditorProps {
  contentId: string;
  initialTitle?: string;
  canvasJson?: Record<string, unknown> | null;
  onSave?: (canvasJson: Record<string, unknown>, imageUrl: string) => void;
}

export function CoverEditor({ contentId, initialTitle, canvasJson, onSave }: CoverEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricRef = useRef<any>(null);
  const { toast } = useToast();
  const [text, setText] = useState(initialTitle || '');
  const [fontSize, setFontSize] = useState(32);
  const [textColor, setTextColor] = useState('#ffffff');
  const [bgColor, setBgColor] = useState('#6366f1');

  useEffect(() => {
    let canvas: any;

    const initFabric = async () => {
      const fabric = await import('fabric');
      if (!canvasRef.current) return;

      canvas = new fabric.Canvas(canvasRef.current, {
        width: 375,
        height: 500,
        backgroundColor: bgColor,
      });
      fabricRef.current = canvas;

      if (canvasJson) {
        canvas.loadFromJSON(canvasJson, () => canvas.renderAll());
      } else if (initialTitle) {
        const textObj = new fabric.IText(initialTitle, {
          left: 375 / 2,
          top: 200,
          originX: 'center',
          originY: 'center',
          fontSize: 32,
          fill: '#ffffff',
          fontFamily: 'sans-serif',
          fontWeight: 'bold',
          textAlign: 'center',
          editable: true,
        });
        canvas.add(textObj);
        canvas.setActiveObject(textObj);
        canvas.renderAll();
      }
    };

    initFabric();

    return () => {
      if (canvas) canvas.dispose();
    };
  }, []);

  const addText = async () => {
    if (!fabricRef.current || !text.trim()) return;
    const fabric = await import('fabric');
    const textObj = new fabric.IText(text, {
      left: 375 / 2,
      top: 250,
      originX: 'center',
      originY: 'center',
      fontSize,
      fill: textColor,
      fontFamily: 'sans-serif',
      fontWeight: 'bold',
      textAlign: 'center',
      editable: true,
    });
    fabricRef.current.add(textObj);
    fabricRef.current.setActiveObject(textObj);
    fabricRef.current.renderAll();
  };

  const updateBackground = () => {
    if (!fabricRef.current) return;
    fabricRef.current.backgroundColor = bgColor;
    fabricRef.current.renderAll();
  };

  const exportPNG = () => {
    if (!fabricRef.current) return;
    const dataURL = fabricRef.current.toDataURL({
      format: 'png',
      quality: 0.9,
      multiplier: 2,
    });

    const link = document.createElement('a');
    link.download = `cover-${contentId}.png`;
    link.href = dataURL;
    link.click();

    toast({ title: '封面已导出' });

    if (onSave) {
      const json = fabricRef.current.toJSON();
      onSave(json, dataURL);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_375px]">
      {/* Controls */}
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Type className="h-4 w-4" />
              文字设置
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label>文字内容</Label>
              <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="输入封面文字" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>字号</Label>
                <Input
                  type="number"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  min={12}
                  max={72}
                />
              </div>
              <div>
                <Label>文字颜色</Label>
                <Input
                  type="color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  className="h-10 p-1"
                />
              </div>
            </div>
            <Button onClick={addText} variant="outline" className="w-full">
              <Type className="mr-2 h-4 w-4" />
              添加文字
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Palette className="h-4 w-4" />
              背景设置
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label>背景颜色</Label>
              <Input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-10 p-1"
              />
            </div>
            <Button onClick={updateBackground} variant="outline" className="w-full">
              应用背景
            </Button>
          </CardContent>
        </Card>

        <Button onClick={exportPNG} className="w-full bg-indigo-600 hover:bg-indigo-700">
          <Download className="mr-2 h-4 w-4" />
          导出封面 PNG
        </Button>
      </div>

      {/* Canvas Preview */}
      <div className="flex flex-col items-center">
        <div className="rounded-lg border-2 border-gray-200 overflow-hidden shadow-lg">
          <canvas ref={canvasRef} />
        </div>
        <p className="mt-2 text-xs text-gray-400">小红书封面 3:4 比例</p>
      </div>
    </div>
  );
}
