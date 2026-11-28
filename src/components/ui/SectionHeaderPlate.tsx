import React from "react";

interface SectionHeaderPlateProps {
  romanOrder: string;
  catalogLabel: string;
  title: string;
  leadThesis: string;
  rightAnnotation?: string;
}

export function SectionHeaderPlate({
  romanOrder,
  catalogLabel,
  title,
  leadThesis,
  rightAnnotation,
}: SectionHeaderPlateProps) {
  return (
    <header
      className="pb-8 mb-10 border-b"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <span
            className="inline-block w-2.5 h-2.5"
            style={{ backgroundColor: "var(--accent-signal)" }}
            aria-hidden="true"
          />
          <span
            className="font-archival-mono text-xs tracking-[0.16em] uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            BAB {romanOrder} / {catalogLabel}
          </span>
        </div>
        {rightAnnotation ? (
          <span
            className="font-archival-mono text-xs tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            {rightAnnotation}
          </span>
        ) : null}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-7">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.03em] leading-[1.05]">
            {title}
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p
            className="font-editorial-serif text-base sm:text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {leadThesis}
          </p>
        </div>
      </div>
    </header>
  );
}
