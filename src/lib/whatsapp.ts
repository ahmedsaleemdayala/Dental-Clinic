import { clinic, timePeriodLabels } from "@/data/clinic";
import { getService } from "@/data/services";
import type { AppointmentRequest } from "./appointment";
import { formatLongDate } from "./format";

export function buildAppointmentMessage(request: AppointmentRequest): string {
  const service = getService(request.service)?.name ?? "Not sure";
  const lines = [
    `Hello ${clinic.name}, I would like to request an appointment.`,
    "",
    `Name: ${request.name}`,
    `Service: ${service}`,
    `Preferred date: ${formatLongDate(request.date)}`,
    `Preferred time: ${timePeriodLabels[request.period]}`,
  ];
  if (request.note) lines.push(`Note: ${request.note}`);

  // A character cut in half by a length limit cannot be encoded, so drop it.
  return lines.join("\n").replace(/\p{Surrogate}/gu, "");
}

/** Without a clinic number, WhatsApp asks the visitor to choose a chat. */
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Link to the clinic's chat, or null while no number is set. */
export function directWhatsAppLink(): string | null {
  return clinic.whatsappNumber ? `https://wa.me/${clinic.whatsappNumber}` : null;
}
