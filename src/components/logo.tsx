import { Bookmark } from "lucide-react";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <div className="rounded-lg bg-primary p-2 text-primary-foreground">
        <Bookmark className="h-6 w-6" />
      </div>
      <span className="text-2xl font-bold text-foreground">Linksage</span>
    </Link>
  );
}
