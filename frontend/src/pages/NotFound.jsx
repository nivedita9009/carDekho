import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="glass-card flex flex-col items-center gap-4 px-6 py-20 text-center">
      <h1 className="text-5xl font-black text-brand-500">404</h1>
      <p className="text-slate-500 dark:text-slate-400">This page took a wrong turn.</p>
      <Link to="/" className="btn-primary">Back to Home</Link>
    </div>
  );
}
