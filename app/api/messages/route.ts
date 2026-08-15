function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  const payload = (await request.json()) as {
    name?: string;
    email?: string;
    topic?: string;
    content?: string;
  };

  const content = cleanText(payload.content, 2000);

  if (content.length < 8) {
    return Response.json(
      { error: "Please leave a slightly longer message." },
      { status: 400 },
    );
  }

  return Response.json(
    {
      error:
        "Message storage is not configured on this deployment yet. Please use the contact link or primary portfolio deployment.",
    },
    { status: 503 },
  );
}
