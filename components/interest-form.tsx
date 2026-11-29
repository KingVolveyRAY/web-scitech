"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { programs } from "../lib/programs";

type FormStatus = { kind: "idle" | "sending" | "success" | "error"; message?: string };

export function InterestForm() {
  const [program, setProgram] = useState("");
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });

  useEffect(() => {
    const onProgram = (event: Event) => {
      const { detail } = event as CustomEvent<unknown>;
      if (programs.some((entry) => entry.id === detail)) {
        setProgram(detail as string);
      }
    };

    window.addEventListener("scitech:program", onProgram);
    return () => window.removeEventListener("scitech:program", onProgram);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === "sending") return;

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    setStatus({ kind: "sending", message: "Sedang mengirim…" });

    try {
      const response = await fetch("/api/pendaftaran", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const { message } = await response.json();

      if (!response.ok) {
        setStatus({ kind: "error", message });
        return;
      }

      form.reset();
      setProgram("");
      setStatus({ kind: "success", message });
    } catch {
      setStatus({ kind: "error", message: "Pengiriman gagal. Coba lagi dalam beberapa saat." });
    }
  }

  return (
    <form className="interest-form" onSubmit={submit} aria-busy={status.kind === "sending"}>
      <label htmlFor="name">Nama orang tua / wali</label>
      <input id="name" name="name" autoComplete="name" placeholder="Nama lengkap" required minLength={2} maxLength={100} />
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" autoComplete="email" placeholder="kamu@contoh.com" required maxLength={254} />
      <label htmlFor="interest-program">Program yang diminati</label>
      <select id="interest-program" name="program" value={program} onChange={(event) => setProgram(event.target.value)} required>
        <option value="" disabled>Pilih program</option>
        {programs.map((item) => <option value={item.id} key={item.id}>{item.title}</option>)}
      </select>
      <p className="form-note">Email digunakan untuk tindak lanjut pendaftaran dan informasi program pilihan.</p>
      <button className="button button-primary" type="submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Mengirim…" : "Kirim minat"} <ArrowRight size={18} />
      </button>
      <p className="form-status" data-kind={status.kind} role="status">{status.message}</p>
    </form>
  );
}
