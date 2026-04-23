import { NextResponse } from "next/server"

type Body = {
  apiKey?: string
}

function normalizeApiKey(raw: string) {
  const trimmed = raw.trim()
  return trimmed.replace(/^bearer\s+/i, "")
}

export async function POST(req: Request) {
  let body: Body
  try {
    body = (await req.json()) as Body
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    )
  }

  const apiKey = normalizeApiKey(body.apiKey ?? process.env.ANTHROPIC_API_KEY ?? "")
  if (!apiKey) {
    return NextResponse.json(
      { ok: false, error: "Missing API key. Provide apiKey or set ANTHROPIC_API_KEY." },
      { status: 400 }
    )
  }

  try {
    const res = await fetch("https://api.anthropic.com/v1/models", {
      method: "GET",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
        accept: "application/json",
      },
      cache: "no-store",
    })

    if (!res.ok) {
      const requestId = res.headers.get("request-id")
      const text = await res.text().catch(() => "")
      return NextResponse.json(
        {
          ok: false,
          error: `Claude API rejected the request (${res.status}).`,
          status: res.status,
          requestId: requestId ?? undefined,
          details: text ? text.slice(0, 500) : undefined,
        },
        { status: res.status }
      )
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { ok: false, error: "Network error while calling Claude API." },
      { status: 502 }
    )
  }
}
