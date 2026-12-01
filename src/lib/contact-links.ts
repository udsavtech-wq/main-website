import { contact } from "@/config/site";

export const contactLinks = {
  email: contact.email ? `mailto:${contact.email}` : null,
  phone: contact.phone ? `tel:${contact.phone.replace(/[^+0-9]/g, "")}` : null,
  whatsapp: contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}` : null,
};
