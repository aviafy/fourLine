import { z } from "zod";

const required = "შეავსეთ ეს ველი.";
const maxLength = "შეამცირეთ ტექსტის სიგრძე.";

export const proposalSchema = z.object({
  name: z.string().trim().min(2, required).max(120, maxLength),
  phone: z.string().trim().max(28, "შეიყვანეთ სწორი ტელეფონის ნომერი.").refine(
    (value) => /^\+?[\d(). -]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, "")),
    "შეიყვანეთ სწორი ტელეფონის ნომერი.",
  ),
  description: z.string().trim().min(5, "მოკლედ დაწერეთ, რა სამუშაო გჭირდებათ.").max(3000, maxLength),
  privacy: z.literal(true, { error: "მონიშნეთ კონფიდენციალურობის პირობებზე თანხმობა." }),
});

export type Proposal = z.infer<typeof proposalSchema>;
export type ProposalErrors = Partial<Record<keyof Proposal, string[]>>;
