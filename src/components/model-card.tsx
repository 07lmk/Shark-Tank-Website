import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/pricing";
import type { CatalogModel } from "@/lib/types";

export function ModelCard({ model }: { model: CatalogModel }) {
  return (
    <article className="group flex flex-col border border-line bg-paper transition-colors hover:border-ink/30">
      <Link
        href={`/models/${model.slug}`}
        className="relative block aspect-[4/5] w-full overflow-hidden bg-mist"
      >
        <Image
          src={model.image}
          alt={model.name}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 400px"
          className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.035]"
        />
        {model.badge ? (
          <span className="absolute top-3 left-3 bg-ink px-2 py-1 text-[9px] tracking-[0.16em] text-bone uppercase">
            {model.badge}
          </span>
        ) : null}
        <span className="absolute right-3 bottom-3 bg-paper/90 px-2 py-1 text-[9px] tracking-[0.16em] uppercase backdrop-blur">
          {model.series}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-[23px] leading-none">{model.name}</h3>
          <p className="text-[13px] tabular-nums">
            <span className="mr-1 text-[10px] tracking-[0.12em] text-muted uppercase">from</span>
            {formatPrice(model.basePrice)}
          </p>
        </div>
        <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{model.tagline}</p>

        <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-line py-3 text-[11px]">
          <div>
            <dt className="text-[9px] tracking-[0.12em] text-muted uppercase">Capacity</dt>
            <dd className="mt-0.5">{model.capacity}</dd>
          </div>
          <div>
            <dt className="text-[9px] tracking-[0.12em] text-muted uppercase">Cycle</dt>
            <dd className="mt-0.5">{model.cycleTime}</dd>
          </div>
          <div>
            <dt className="text-[9px] tracking-[0.12em] text-muted uppercase">Width</dt>
            <dd className="mt-0.5">{model.dimensions.split(" × ")[0]} mm</dd>
          </div>
        </dl>

        <div className="mt-auto flex gap-2 pt-4">
          <Link href={`/configure?model=${model.slug}`} className="btn-dark flex-1 !px-3 !text-[10.5px]">
            Build yours
          </Link>
          <Link
            href={`/models/${model.slug}`}
            className="btn-light !px-3 !text-[10.5px]"
            aria-label={`View ${model.name} details`}
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
