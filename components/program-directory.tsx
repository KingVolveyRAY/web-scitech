"use client";

import { useState } from "react";
import { ArrowUpRight, Atom, Binary, Sigma } from "lucide-react";
import { categories, programs } from "../lib/programs";

const icons = { sains: Atom, teknologi: Binary, matematika: Sigma };

export function ProgramDirectory() {
  const [category, setCategory] = useState<string>("semua");
  const filtered = programs.filter((program) => category === "semua" || program.category === category);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter bidang belajar">
        {[{ id: "semua", label: "Semua program" }, ...categories].map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={category === item.id}
            onClick={() => setCategory(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="program-grid">
        {filtered.map((program) => {
          const Icon = icons[program.category];
          return (
            <article className="program-card" key={program.id}>
              <div className="program-visual" data-category={program.category} aria-hidden="true">
                <div className="program-orbit"><Icon size={62} strokeWidth={1.15} /></div>
              </div>
              <div className="program-info">
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <a
                  className="text-link"
                  href="#pendaftaran"
                  onClick={() => window.dispatchEvent(new CustomEvent("scitech:program", { detail: program.id }))}
                >
                  Pilih program <span className="sr-only">{program.title}</span><ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
