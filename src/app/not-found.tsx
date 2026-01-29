import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
      <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Page not found</h2>
      <p className="text-zinc-600 dark:text-zinc-400">
        The page you're looking for doesn't exist.
      </p>
      <Link
        href="/"
        className="rounded-full bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Go home
      </Link>
    </div>
  );
}
