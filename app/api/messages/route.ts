import { env } from "cloudflare:workers";
import { getDb } from "../../../db";
import { messages } from "../../../db/schema";

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

async function ensureMessagesTable() {
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      topic TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`,
  ).run();
}

function toRouteErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Unexpected error";
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as {
      name?: string;
      email?: string;
      topic?: string;
      content?: string;
    };

    const name = cleanText(payload.name, 80) || "Portfolio visitor";
    const email = cleanText(payload.email, 120);
    const topic = cleanText(payload.topic, 80) || "Portfolio note";
    const content = cleanText(payload.content, 2000);

    if (content.length < 8) {
      return Response.json(
        { error: "Please leave a slightly longer message." },
        { status: 400 },
      );
    }

    await ensureMessagesTable();
    const db = getDb();
    const [message] = await db
      .insert(messages)
      .values({ name, email, topic, content })
      .returning();

    return Response.json({ message }, { status: 201 });
  } catch (error) {
    return Response.json(
      { error: toRouteErrorMessage(error) },
      { status: 500 },
    );
  }
}
