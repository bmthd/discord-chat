import { InteractionResponseType } from "../types";

export function handlePing(): Response {
  return Response.json({ type: InteractionResponseType.Pong });
}
