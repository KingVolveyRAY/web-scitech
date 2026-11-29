import { neon } from "@neondatabase/serverless";
import { programs } from "../../../lib/programs";

const validEmail = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
const response = (message: string, status: number) => Response.json({ message }, { status });

export async function POST(request: Request) {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return response("Format pengiriman tidak valid.", 400);
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return response("Lengkapi nama, email, dan program pilihan.", 400);
  }

  const fields = input as Record<string, unknown>;
  const name = typeof fields.name === "string" ? fields.name.trim() : "";
  const email = typeof fields.email === "string" ? fields.email.trim().toLowerCase() : "";
  const program = programs.find((item) => item.id === fields.program);

  if (name.length < 2 || name.length > 100 || email.length > 254 || !validEmail.test(email) || !program) {
    return response("Cek kembali nama, email, dan program pilihan kamu.", 400);
  }

  const connection = process.env.DATABASE_URL;
  if (!connection) {
    return response("Pendaftaran belum dibuka. Silakan coba lagi nanti.", 503);
  }

  try {
    const sql = neon(connection);
    await sql`
      INSERT INTO program_interests (full_name, email, program)
      VALUES (${name}, ${email}, ${program.id})
      ON CONFLICT (email, program) DO NOTHING
    `;
    return response("Terima kasih. Minat kamu sudah tercatat.", 200);
  } catch {
    console.error("Failed to save a SciTech program interest.");
    return response("Minat belum tersimpan. Silakan coba lagi nanti.", 503);
  }
}
