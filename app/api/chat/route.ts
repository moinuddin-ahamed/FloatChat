import { NextResponse } from "next/server"

type ChatMessage = { role: "user" | "assistant" | "system"; content: string }

export async function POST(req: Request) {
  try {
    const { prompt, messages, system, model, temperature, stream } = await req.json()

    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: "Missing GEMINI_API_KEY" }, { status: 500 })
    }

    // Build contents array for Gemini REST API
    const contents: any[] = []

    if (Array.isArray(messages) && messages.length > 0) {
      for (const m of messages as ChatMessage[]) {
        if (!m?.content) continue
        const role = m.role === "assistant" ? "model" : "user"
        contents.push({ role, parts: [{ text: String(m.content) }] })
      }
    }

    if (prompt && (!Array.isArray(messages) || messages.length === 0)) {
      contents.push({ role: "user", parts: [{ text: String(prompt) }] })
    }

    if (contents.length === 0) {
      return NextResponse.json({ error: "No prompt or messages provided" }, { status: 400 })
    }

    // Use the correct model name for Gemini API (with models/ prefix)
    const usedModel = String(model || "models/gemini-2.5-flash") 

    const body: any = {
      contents,
    }
    if (system) {
      body.systemInstruction = { parts: [{ text: String(system) }] }
    }
    if (temperature !== undefined) {
      body.generationConfig = { temperature: Number(temperature) }
    }

    // If streaming is requested, simulate streaming with regular API
    if (stream) {
      // Use regular generateContent endpoint since streamGenerateContent may not work as expected
      const genUrl = `https://generativelanguage.googleapis.com/v1beta/${usedModel}:generateContent?key=${apiKey}`
      
      const res = await fetch(genUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const errorText = await res.text()
        console.error("Gemini API Error:", res.status, errorText)
        return NextResponse.json({ 
          error: "Gemini API error", 
          detail: `Status: ${res.status} - ${errorText}`,
        }, { status: res.status })
      }

      const data = await res.json()
      const fullText = data?.candidates?.[0]?.content?.parts?.[0]?.text || ""

      // Create a readable stream that simulates streaming by sending text in chunks
      const encoder = new TextEncoder()
      const readable = new ReadableStream({
        async start(controller) {
          try {
            const words = fullText.split(' ')
            
            for (let i = 0; i < words.length; i++) {
              const word = words[i]
              const isLast = i === words.length - 1
              const textChunk = word + (isLast ? '' : ' ')
              
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: textChunk })}\n\n`))
              
              // Add a small delay to simulate streaming
              if (!isLast) {
                await new Promise(resolve => setTimeout(resolve, 50))
              }
            }
            
            controller.close()
          } catch (error) {
            controller.error(error)
          }
        }
      })

      return new Response(readable, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          'Connection': 'keep-alive',
        },
      })
    }

    // Non-streaming response (fallback)
    const nonStreamUrl = `https://generativelanguage.googleapis.com/v1beta/${usedModel}:generateContent?key=${apiKey}`
    
    const res = await fetch(nonStreamUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })

    if (!res.ok) {
      const errorText = await res.text()
      console.error("Gemini API Error:", res.status, errorText)
      return NextResponse.json({ 
        error: "Gemini API error", 
        detail: `Status: ${res.status} - ${errorText}`,
        model: usedModel,
        url: nonStreamUrl.replace(apiKey, "***")
      }, { status: res.status })
    }

    const data = await res.json()
    const parts = data?.candidates?.[0]?.content?.parts
    const text = Array.isArray(parts)
      ? parts.map((p: any) => p?.text).filter(Boolean).join("\n")
      : ""

    return NextResponse.json({ text })
  } catch (err: any) {
    return NextResponse.json({ error: "Server error", detail: String(err?.message || err) }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ status: "ok" })
}
