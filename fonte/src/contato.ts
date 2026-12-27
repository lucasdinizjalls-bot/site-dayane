// Edite aqui o número de WhatsApp (formato internacional, somente dígitos).
export const WHATSAPP_NUMBER = "5521981054183";
export const INSTAGRAM_HANDLE = "dayanemaquiagem";

export const WHATSAPP_MESSAGE =
  "Oi, Dayane! Vim pelo seu site e quero consultar disponibilidade para maquiagem ou penteado. Pode me passar as informações?";

export function whatsappLink(message: string = WHATSAPP_MESSAGE) {
  const digits = WHATSAPP_NUMBER.replace(/\D/g, "");
  const phone = digits || "0";
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
