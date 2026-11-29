"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { categories, programAnchor, programs } from "../lib/programs";

type CategoryFilter = "semua" | (typeof categories)[number]["id"];

export function ProgramDirectory() {
  const [category, setCategory] = useState<CategoryFilter>("semua");
  const [requestedAnchor, setRequestedAnchor] = useState("");
  const filtered = programs.filter((program) => category === "semua" || program.category === category);

  useEffect(() => {
    function revealFromHash() {
      const anchor = window.location.hash.slice(1);
      if (anchor === "program") {
        setCategory("semua");
      } else if (programs.some(({ id }) => programAnchor(id) === anchor)) {
        setCategory("semua");
        setRequestedAnchor(anchor);
      }
    }

    revealFromHash();
    window.addEventListener("hashchange", revealFromHash);
    window.addEventListener("scitech:reveal-class", revealFromHash);
    return () => {
      window.removeEventListener("hashchange", revealFromHash);
      window.removeEventListener("scitech:reveal-class", revealFromHash);
    };
  }, []);

  useEffect(() => {
    if (!requestedAnchor) return;
    const card = document.getElementById(requestedAnchor);
    card?.focus({ preventScroll: true });
    card?.scrollIntoView({ block: "start" });
    setRequestedAnchor("");
  }, [requestedAnchor]);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter program">
        {[{ id: "semua", label: "Semua program" } as const, ...categories].map((item) => (
          <button key={item.id} type="button" aria-pressed={category === item.id} onClick={() => setCategory(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{filtered.length} program ditampilkan</p>
      <div className="program-grid">
        {filtered.map((program) => (
          <article className="program-card" id={programAnchor(program.id)} tabIndex={-1} key={program.id}>
            <div className="program-visual">
              <Image src={`/scitech/${program.id}.webp`} alt="" fill sizes="(max-width: 560px) 94vw, (max-width: 900px) 45vw, 30vw" />
            </div>
            <div className="program-info">
              <p className="eyebrow program-audience">{program.audience}</p>
              <h3>{program.title}</h3>
              <p>{program.description}</p>
              {program.duration && <p className="program-duration">{program.duration}</p>}
              <ul className="topics" aria-label="Materi kelas">
                {program.topics.map((topic) => <li key={topic}>{topic}</li>)}
              </ul>
              <a
                className="text-link program-link"
                href="#pendaftaran"
                onClick={() => window.dispatchEvent(new CustomEvent("scitech:program", { detail: program.id }))}
              >
                Pilih program <span className="sr-only">{program.title}</span><ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
