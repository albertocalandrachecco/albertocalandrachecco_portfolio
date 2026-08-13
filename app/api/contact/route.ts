import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Semplice validazione email, sufficiente per filtrare gli errori più comuni.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: { name?: string; email?: string; message?: string };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Corpo della richiesta non valido." },
      { status: 400 }
    );
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const message = (body.message || "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Nome, email e messaggio sono obbligatori." },
      { status: 400 }
    );
  }

  if (name.length > 200 || email.length > 200 || message.length > 5000) {
    return NextResponse.json(
      { error: "Uno dei campi supera la lunghezza massima consentita." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Indirizzo email non valido." },
      { status: 400 }
    );
  }

  try {
    await prisma.contactMessage.create({
      data: { name, email, message },
    });
  } catch (err) {
    console.error("Errore nel salvataggio del messaggio di contatto:", err);
    return NextResponse.json(
      {
        error:
          "Impossibile salvare il messaggio. Verifica che DATABASE_URL sia configurato correttamente.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
