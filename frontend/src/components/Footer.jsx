export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
      <p>© {new Date().getFullYear()} CarFinder. Helping buyers decide with confidence.</p>
    </footer>
  );
}
