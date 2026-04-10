'use client';

import { useRef, useState } from 'react';
import { Download, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Slide } from '@/lib/types';

const THEMES = [
  {
    name: '经典黑白',
    cover: { bg: '#1a1a1a', bg2: '#2a2a2a', text: '#ffffff', sub: '#ffffffcc', tagBg: '#ffffff15', tagText: '#ffffffaa', accent: '#ffffff', decoOpacity: '0.04' },
    page: { bg: '#ffffff', bg2: '#f9f9f9', heading: '#1a1a1a', text: '#444444', accent: '#1a1a1a', line: '#e5e5e5', numBg: '#1a1a1a', numText: '#ffffff', bulletBg: '#f5f5f5', bulletBorder: '#e8e8e8', dotColor: '#d0d0d0' },
    ending: { bg: '#f5f5f0', text: '#1a1a1a', sub: '#666666', tagBg: '#1a1a1a0d', tagText: '#1a1a1a99', accent: '#1a1a1a' },
  },
  {
    name: '焦糖拿铁',
    cover: { bg: '#8b6f47', bg2: '#7a6040', text: '#faf6f1', sub: '#faf6f1cc', tagBg: '#faf6f115', tagText: '#faf6f1aa', accent: '#faf6f1', decoOpacity: '0.06' },
    page: { bg: '#faf6f1', bg2: '#f5efe7', heading: '#5c4a2e', text: '#6b5d4d', accent: '#8b6f47', line: '#e8ddd0', numBg: '#8b6f47', numText: '#faf6f1', bulletBg: '#f5efe7', bulletBorder: '#e8ddd0', dotColor: '#d4c5b0' },
    ending: { bg: '#f0e8dc', text: '#5c4a2e', sub: '#8b7a60', tagBg: '#8b6f4712', tagText: '#5c4a2e88', accent: '#8b6f47' },
  },
  {
    name: '石墨蓝',
    cover: { bg: '#2c3e50', bg2: '#243342', text: '#ecf0f1', sub: '#ecf0f1cc', tagBg: '#ecf0f115', tagText: '#ecf0f1aa', accent: '#ecf0f1', decoOpacity: '0.05' },
    page: { bg: '#f8fafb', bg2: '#f0f4f7', heading: '#2c3e50', text: '#4a5568', accent: '#2c3e50', line: '#e2e8f0', numBg: '#2c3e50', numText: '#ecf0f1', bulletBg: '#f0f4f7', bulletBorder: '#e2e8f0', dotColor: '#c8d4de' },
    ending: { bg: '#eef2f5', text: '#2c3e50', sub: '#5a6e80', tagBg: '#2c3e500d', tagText: '#2c3e5088', accent: '#2c3e50' },
  },
  {
    name: '豆沙红',
    cover: { bg: '#9b4d5a', bg2: '#884350', text: '#fdf5f5', sub: '#fdf5f5cc', tagBg: '#fdf5f515', tagText: '#fdf5f5aa', accent: '#fdf5f5', decoOpacity: '0.06' },
    page: { bg: '#fdf8f8', bg2: '#f8f0f1', heading: '#7a3344', text: '#6b5558', accent: '#9b4d5a', line: '#f0dde0', numBg: '#9b4d5a', numText: '#fdf5f5', bulletBg: '#f8f0f1', bulletBorder: '#f0dde0', dotColor: '#dcc4c8' },
    ending: { bg: '#f5eced', text: '#7a3344', sub: '#9b6a72', tagBg: '#9b4d5a0d', tagText: '#7a334488', accent: '#9b4d5a' },
  },
  {
    name: '松柏绿',
    cover: { bg: '#3d5c4a', bg2: '#344f40', text: '#f2f7f4', sub: '#f2f7f4cc', tagBg: '#f2f7f415', tagText: '#f2f7f4aa', accent: '#f2f7f4', decoOpacity: '0.05' },
    page: { bg: '#f7faf8', bg2: '#eff5f1', heading: '#2d4636', text: '#4a5e50', accent: '#3d5c4a', line: '#dce8e0', numBg: '#3d5c4a', numText: '#f2f7f4', bulletBg: '#eff5f1', bulletBorder: '#dce8e0', dotColor: '#bfd4c6' },
    ending: { bg: '#edf3ef', text: '#2d4636', sub: '#5a7a66', tagBg: '#3d5c4a0d', tagText: '#2d463688', accent: '#3d5c4a' },
  },
];

interface SlidePreviewProps {
  slides: Slide[];
  title: string;
  tags: string[];
}

/* ─── Cover Slide ─── */
function CoverSlide({ slide, tags, theme }: { slide: Slide; tags: string[]; theme: typeof THEMES[0] }) {
  const c = theme.cover;
  return (
    <div className="w-full aspect-[3/4] rounded-xl flex flex-col relative overflow-hidden" style={{ background: `linear-gradient(160deg, ${c.bg2} 0%, ${c.bg} 100%)` }}>
      {/* Decorative circles */}
      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full" style={{ background: `${c.accent}${c.decoOpacity === '0.06' ? '0f' : '0a'}` }} />
      <div className="absolute top-1/3 -left-10 w-28 h-28 rounded-full" style={{ background: `${c.accent}06` }} />
      <div className="absolute bottom-20 right-8 w-16 h-16 rounded-full" style={{ background: `${c.accent}08` }} />

      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: `linear-gradient(90deg, ${c.accent}00, ${c.accent}30, ${c.accent}00)` }} />

      {/* Page indicator */}
      <div className="absolute top-7 right-8">
        <span className="text-[10px] font-medium tracking-widest uppercase" style={{ color: `${c.accent}50` }}>01</span>
      </div>

      {/* Content area - bottom aligned */}
      <div className="mt-auto relative z-10 p-9 pb-10 space-y-4">
        <div className="w-10 h-[3px] rounded-full mb-5" style={{ background: `${c.accent}40` }} />
        <h1 className="text-[26px] font-extrabold leading-[1.4] tracking-tight" style={{ color: c.text, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
          {slide.heading}
        </h1>
        {slide.subheading && (
          <p className="text-[13px] leading-relaxed font-normal" style={{ color: c.sub }}>
            {slide.subheading}
          </p>
        )}
        <div className="flex flex-wrap gap-2 pt-4">
          {tags.slice(0, 3).map(t => (
            <span key={t} className="text-[10px] tracking-wider px-3 py-1.5 rounded-full font-medium" style={{ color: c.tagText, background: c.tagBg, backdropFilter: 'blur(4px)' }}>
              #{t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Content Slide ─── */
function ContentSlide({ slide, index, total, theme }: { slide: Slide; index: number; total: number; theme: typeof THEMES[0] }) {
  const p = theme.page;
  const bulletCount = slide.bullets?.length || 0;
  return (
    <div className="w-full aspect-[3/4] rounded-xl flex flex-col relative overflow-hidden" style={{ background: p.bg }}>
      {/* Subtle corner decoration */}
      <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full" style={{ background: `${p.accent}06` }} />
      <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full" style={{ background: `${p.accent}04` }} />

      <div className="flex-1 flex flex-col p-7">
        {/* Header */}
        <div className="flex items-start gap-3 mb-5">
          <span className="text-[11px] font-bold rounded-lg w-8 h-8 flex items-center justify-center shrink-0" style={{ background: p.numBg, color: p.numText }}>
            {String(index).padStart(2, '0')}
          </span>
          <h3 className="text-[17px] font-bold leading-snug flex-1 pt-1" style={{ color: p.heading }}>
            {slide.heading}
          </h3>
        </div>

        {/* Accent line */}
        <div className="flex items-center gap-2 mb-5">
          <div className="h-[2px] w-8 rounded-full" style={{ background: p.accent }} />
          <div className="h-[1px] flex-1" style={{ background: p.line }} />
        </div>

        {/* Bullets */}
        <div className={`flex-1 ${bulletCount <= 2 ? 'space-y-4' : 'space-y-3'}`}>
          {slide.bullets?.map((b, i) => (
            <div
              key={i}
              className="rounded-xl p-3.5"
              style={{ background: p.bulletBg, border: `1px solid ${p.bulletBorder}` }}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 h-5 w-5 rounded-md flex items-center justify-center shrink-0 text-[10px] font-bold" style={{ background: p.numBg, color: p.numText }}>
                  {i + 1}
                </div>
                <span className="text-[12.5px] leading-[1.8] flex-1" style={{ color: p.text }}>
                  {b}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer with page dots */}
        <div className="flex items-center justify-between pt-4 mt-auto">
          <div className="flex gap-[3px]">
            {Array.from({ length: total }).map((_, i) => (
              <div key={i} className="rounded-full" style={{ width: i === index - 1 ? 16 : 5, height: 4, background: i === index - 1 ? p.accent : p.dotColor, transition: 'all 0.3s' }} />
            ))}
          </div>
          <span className="text-[9px] font-medium tracking-wider" style={{ color: p.dotColor }}>
            {String(index).padStart(2, '0')}/{String(total).padStart(2, '0')}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── Ending Slide ─── */
function EndingSlide({ slide, tags, theme }: { slide: Slide; tags: string[]; theme: typeof THEMES[0] }) {
  const e = theme.ending;
  return (
    <div className="w-full aspect-[3/4] rounded-xl flex flex-col items-center justify-center relative overflow-hidden" style={{ background: e.bg }}>
      {/* Decorative elements */}
      <div className="absolute top-8 left-8 w-20 h-20 rounded-full" style={{ background: `${e.accent}06` }} />
      <div className="absolute bottom-12 right-10 w-14 h-14 rounded-full" style={{ background: `${e.accent}06` }} />
      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: `linear-gradient(90deg, ${e.accent}00, ${e.accent}15, ${e.accent}00)` }} />

      <div className="relative z-10 px-9 space-y-5 text-center">
        {/* Icon circle */}
        <div className="mx-auto w-12 h-12 rounded-full flex items-center justify-center text-[20px]" style={{ background: `${e.accent}08` }}>
          <span style={{ color: e.accent }}>&#10024;</span>
        </div>

        <h2 className="text-[22px] font-bold leading-snug" style={{ color: e.text }}>
          {slide.heading}
        </h2>

        {slide.subheading && (
          <p className="text-[13px] leading-relaxed" style={{ color: e.sub }}>
            {slide.subheading}
          </p>
        )}

        <div className="w-8 h-[2px] mx-auto rounded-full" style={{ background: `${e.accent}20` }} />

        <div className="space-y-3">
          {slide.bullets?.map((b, i) => (
            <div key={i} className="rounded-xl px-4 py-3 text-[12.5px] leading-relaxed" style={{ color: e.sub, background: `${e.accent}06` }}>
              {b}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2 pt-3">
          {tags.map(t => (
            <span key={t} className="text-[10px] tracking-wider px-3 py-1.5 rounded-full font-medium" style={{ color: e.tagText, background: e.tagBg }}>
              #{t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SlideCard({ slide, index, total, tags, theme }: {
  slide: Slide; index: number; total: number; tags: string[]; theme: typeof THEMES[0];
}) {
  if (slide.type === 'cover') return <CoverSlide slide={slide} tags={tags} theme={theme} />;
  if (slide.type === 'ending') return <EndingSlide slide={slide} tags={tags} theme={theme} />;
  return <ContentSlide slide={slide} index={index} total={total} theme={theme} />;
}

export function SlidePreview({ slides, title, tags }: SlidePreviewProps) {
  const [current, setCurrent] = useState(0);
  const [themeIdx, setThemeIdx] = useState(0);
  const [exporting, setExporting] = useState(false);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const theme = THEMES[themeIdx];

  const doExport = async (indices: number[]) => {
    setExporting(true);
    try {
      const html2canvas = (await import('html2canvas')).default;
      for (const i of indices) {
        const el = slideRefs.current[i];
        if (!el) continue;
        const canvas = await html2canvas(el, { scale: 3, backgroundColor: null, useCORS: true });
        const link = document.createElement('a');
        link.download = `${title.slice(0, 20)}_${i + 1}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        await new Promise(r => setTimeout(r, 300));
      }
    } catch (e) {
      console.error('Export failed:', e);
    } finally {
      setExporting(false);
    }
  };

  if (!slides?.length) return null;

  return (
    <div className="space-y-5">
      {/* Theme picker */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">{slides.length} 张卡片</span>
        <div className="flex items-center gap-2">
          {THEMES.map((t, i) => (
            <button
              key={i}
              onClick={() => setThemeIdx(i)}
              title={t.name}
              className="group relative"
            >
              <div
                className="w-6 h-6 rounded-full border-2 transition-all"
                style={{
                  background: t.cover.bg,
                  borderColor: i === themeIdx ? t.page.accent : 'transparent',
                  transform: i === themeIdx ? 'scale(1.2)' : 'scale(1)',
                  boxShadow: i === themeIdx ? '0 0 0 2px white, 0 0 0 4px ' + t.page.accent : 'none',
                }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Slide viewer */}
      <div className="relative mx-auto" style={{ maxWidth: 320 }}>
        <div ref={el => { slideRefs.current[current] = el; }} className="shadow-xl rounded-xl">
          <SlideCard slide={slides[current]} index={current + 1} total={slides.length} tags={tags} theme={theme} />
        </div>

        {slides.length > 1 && (
          <>
            <button
              onClick={() => setCurrent(i => Math.max(0, i - 1))}
              disabled={current === 0}
              className="absolute -left-12 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center disabled:opacity-20 hover:scale-105 transition"
            >
              <ChevronLeft className="h-4 w-4 text-gray-500" />
            </button>
            <button
              onClick={() => setCurrent(i => Math.min(slides.length - 1, i + 1))}
              disabled={current === slides.length - 1}
              className="absolute -right-12 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center disabled:opacity-20 hover:scale-105 transition"
            >
              <ChevronRight className="h-4 w-4 text-gray-500" />
            </button>
          </>
        )}
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="rounded-full transition-all"
            style={{ width: i === current ? 20 : 6, height: 6, background: i === current ? theme.page.accent : theme.page.dotColor }}
          />
        ))}
      </div>

      {/* Export */}
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => doExport([current])} disabled={exporting} className="flex-1">
          {exporting ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Download className="mr-1.5 h-3.5 w-3.5" />}
          保存当前页
        </Button>
        <Button size="sm" onClick={() => doExport(slides.map((_, i) => i))} disabled={exporting} className="flex-1">
          {exporting ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Download className="mr-1.5 h-3.5 w-3.5" />}
          保存全部 ({slides.length}张)
        </Button>
      </div>

      {/* Hidden slides for batch export */}
      <div className="fixed -left-[9999px] top-0" aria-hidden>
        {slides.map((slide, i) => (
          <div key={i} ref={el => { slideRefs.current[i] = el; }} style={{ width: 360 }}>
            <SlideCard slide={slide} index={i + 1} total={slides.length} tags={tags} theme={theme} />
          </div>
        ))}
      </div>
    </div>
  );
}
