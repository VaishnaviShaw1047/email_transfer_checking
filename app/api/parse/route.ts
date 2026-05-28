import { NextResponse } from "next/server";
import { z } from "zod";
import { parseEmail } from "@/lib/parser";

const parseRequest = z.object({
  body: z.string().min(1),
  senderEmail: z.string().email(),
  subject: z.string().min(1),
  receivedAt: z.string().optional()
});

export async function POST(req: Request) {
  const input = parseRequest.safeParse(await req.json());
  if (!input.success) return NextResponse.json({ error: "Invalid parse request", issues: input.error.flatten() }, { status: 400 });

  const transaction = await parseEmail(input.data);
  return NextResponse.json({ transaction });
}
