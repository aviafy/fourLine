import { proposalLabels } from "@/data/proposal";
import type { Proposal } from "./proposal-schema";

function deliveryConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.PROPOSAL_FROM_EMAIL?.trim();
  const to = process.env.PROPOSAL_TO_EMAIL?.trim();
  return apiKey && from && to ? { apiKey, from, to } : null;
}

export function proposalDeliveryReady() {
  return Boolean(deliveryConfig());
}

export async function deliverProposal(proposal: Proposal, idempotencyKey: string) {
  const config = deliveryConfig();
  if (!config) return "unconfigured";

  const { name, phone, description } = proposal;
  const text = [
    `${proposalLabels.name}: ${name}`,
    `${proposalLabels.phone}: ${phone}`,
    "",
    description,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(9000),
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `voltnet-proposal/${idempotencyKey}`,
      },
      body: JSON.stringify({
        from: config.from, to: [config.to],
        subject: `VoltNet — ახალი მოთხოვნა: ${name}, ${phone}`, text,
      }),
    });
    if (response.ok) {
      const result = await response.json();
      if (typeof result.id === "string" && result.id) return "accepted";
    }
    console.error("Proposal provider returned an unexpected response", response.status);
  } catch {
    console.error("Could not reach the proposal provider");
  }

  return "failed";
}
