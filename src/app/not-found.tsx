import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="shell py-24 md:py-32">
      <div className="mx-auto max-w-xl border border-line bg-paper p-8 text-center md:p-12">
        <p className="eyebrow text-[9px] text-muted">404</p>
        <h1 className="mt-3 font-serif text-[34px] leading-tight">Nothing in this drawer.</h1>
        <p className="mt-3 text-[13px] leading-relaxed text-muted">
          The page or reservation you were looking for is not here. Try the configurator instead.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
          <Link href="/configure" className="btn-dark">
            Open configurator <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/models" className="btn-light">
            Explore models
          </Link>
        </div>
      </div>
    </div>
  );
}
