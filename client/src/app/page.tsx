import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-50/50 via-white to-violet-50/50 px-4">
      <div className="mx-auto max-w-lg text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white text-3xl font-bold shadow-xl shadow-indigo-500/20">
            薯
          </div>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Wootile Redbook
        </h1>
        <p className="mt-1 text-base text-gray-400">
          AI Creator Studio
        </p>
        <p className="mt-4 text-sm text-gray-500 leading-relaxed">
          AI 驱动的小红书内容创作工作台<br />
          从灵感到发布，一站式搞定
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:from-indigo-700 hover:to-violet-700 transition-all"
          >
            开始创作
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-8 py-3 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-all"
          >
            注册账号
          </Link>
        </div>
        <p className="mt-16 text-[11px] text-gray-300">
          Beta 内测版 · 仅限受邀用户使用
        </p>
      </div>
    </div>
  );
}
