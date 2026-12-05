import { createHmac } from "crypto"
import { NextResponse } from "next/server"
import { z } from "zod"

const contactSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  message: z.string().min(10),
})

function getContactMailConfig() {
  return {
    apiKey: process.env.RESEND_API_KEY?.trim(),
    fromEmail:
      process.env.CONTACT_FROM_EMAIL?.trim() || "Ventrion Lab <onboarding@resend.dev>",
    toEmail: process.env.CONTACT_TO_EMAIL?.trim(),
  }
}

function getVentrionHubConfig() {
  return {
    hubUrl: (
      process.env.VENTRION_HUB_URL?.trim() || "https://hub.ventrionlab.cl"
    ).replace(/\/$/, ""),
    webhookSecret: process.env.VENTRION_HUB_INBOUND_SECRET?.trim(),
    toAddress:
      process.env.VENTRION_HUB_INBOUND_TO?.trim() || "hub+leads@ventrionlab.cl",
    workspaceId: process.env.VENTRION_HUB_WORKSPACE_ID?.trim() || undefined,
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

function buildContactEmailHtml(data: z.infer<typeof contactSchema>) {
  const submittedAt = new Date().toLocaleString("es-CL", {
    dateStyle: "medium",
    timeStyle: "short",
  })
  const companyLabel = data.company?.trim() || "No informado"
  const safeName = escapeHtml(data.fullName.trim())
  const safeEmail = escapeHtml(data.email.trim())
  const safeCompany = escapeHtml(companyLabel)
  const safeMessage = escapeHtml(data.message.trim())

  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
      <h1 style="margin-bottom: 16px; font-size: 20px;">Nuevo contacto desde ventrionlab.cl</h1>
      <p style="margin: 0 0 8px;"><strong>Nombre:</strong> ${safeName}</p>
      <p style="margin: 0 0 8px;"><strong>Email:</strong> ${safeEmail}</p>
      <p style="margin: 0 0 8px;"><strong>Empresa:</strong> ${safeCompany}</p>
      <p style="margin: 0 0 8px;"><strong>Fecha:</strong> ${escapeHtml(submittedAt)}</p>
      <div style="margin-top: 24px;">
        <p style="margin: 0 0 8px;"><strong>Mensaje:</strong></p>
        <div style="padding: 16px; border: 1px solid #e5e7eb; border-radius: 12px; background: #f9fafb; white-space: pre-wrap;">${safeMessage}</div>
      </div>
    </div>
  `
}

async function sendContactEmail(data: z.infer<typeof contactSchema>) {
  const { apiKey, fromEmail, toEmail } = getContactMailConfig()
  const companyLabel = data.company?.trim() || "No informado"

  if (!apiKey) {
    throw new Error("Missing RESEND_API_KEY")
  }

  if (!toEmail) {
    throw new Error("Missing CONTACT_TO_EMAIL")
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: data.email,
      subject: `Nuevo contacto web: ${data.fullName} - ${companyLabel}`,
      text: [
        "Nuevo contacto desde ventrionlab.cl",
        `Nombre: ${data.fullName}`,
        `Email: ${data.email}`,
        `Empresa: ${companyLabel}`,
        "",
        "Mensaje:",
        data.message,
      ].join("\n"),
      html: buildContactEmailHtml(data),
    }),
  })

  if (!response.ok) {
    const details = await response.text().catch(() => "")
    throw new Error(`Resend error: ${response.status} ${details}`)
  }
}

async function forwardLeadToVentrionHub(data: z.infer<typeof contactSchema>) {
  const { hubUrl, webhookSecret, toAddress, workspaceId } =
    getVentrionHubConfig()
  if (!webhookSecret) {
    throw new Error("Missing VENTRION_HUB_INBOUND_SECRET")
  }

  const companyLabel = data.company?.trim() || "No informado"
  const payload = JSON.stringify({
    fromEmail: data.email,
    fromName: data.fullName,
    toAddress,
    subject: `Nuevo contacto web: ${data.fullName} - ${companyLabel}`,
    textBody: [
      "Nuevo contacto desde ventrionlab.cl",
      `Nombre: ${data.fullName}`,
      `Email: ${data.email}`,
      `Empresa: ${companyLabel}`,
      "",
      "Mensaje:",
      data.message,
    ].join("\n"),
    ...(workspaceId ? { workspaceId } : {}),
  })

  const signature =
    "sha256=" + createHmac("sha256", webhookSecret).update(payload).digest("hex")

  const response = await fetch(`${hubUrl}/api/webhooks/email-inbound`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-hub-signature-256": signature,
    },
    body: payload,
    cache: "no-store",
  })

  if (!response.ok) {
    const details = await response.text().catch(() => "")
    throw new Error(`Ventrion Hub webhook error: ${response.status} ${details}`)
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const data = contactSchema.parse(body)

    const { apiKey, toEmail } = getContactMailConfig()
    const { webhookSecret } = getVentrionHubConfig()

    const deliveries: Array<Promise<void>> = []
    if (webhookSecret) {
      deliveries.push(forwardLeadToVentrionHub(data))
    }
    if (apiKey && toEmail) {
      deliveries.push(sendContactEmail(data))
    }

    if (deliveries.length === 0) {
      throw new Error(
        "No contact delivery channel configured (set VENTRION_HUB_INBOUND_SECRET or RESEND_API_KEY + CONTACT_TO_EMAIL)"
      )
    }

    const results = await Promise.allSettled(deliveries)
    const anySucceeded = results.some((result) => result.status === "fulfilled")
    if (!anySucceeded) {
      const reasons = results
        .filter((r): r is PromiseRejectedResult => r.status === "rejected")
        .map((r) => (r.reason instanceof Error ? r.reason.message : String(r.reason)))
        .join(" | ")
      throw new Error(reasons || "All contact delivery channels failed")
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, error: "invalid_payload", details: error.flatten() },
        { status: 400 },
      )
    }

    if (error instanceof Error) {
      return NextResponse.json(
        { ok: false, error: "contact_delivery_failed", message: error.message },
        { status: 500 },
      )
    }

    return NextResponse.json(
      { ok: false, error: "unknown_error" },
      { status: 500 },
    )
  }
}
