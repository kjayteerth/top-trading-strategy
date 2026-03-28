import { Link } from "wouter";
import { ChevronRight, Home } from "lucide-react";

interface Crumb {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex items-center gap-1.5 text-sm text-slate-400 flex-wrap">
        <li>
          <Link href="/" className="hover:text-blue-400 transition flex items-center gap-1 py-1">
            <Home className="w-3.5 h-3.5" />
            Home
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <ChevronRight className="w-3 h-3 text-slate-600" />
            {item.href ? (
              <Link href={item.href} className="hover:text-blue-400 transition py-1">
                {item.label}
              </Link>
            ) : (
              <span className="text-slate-300 py-1">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
