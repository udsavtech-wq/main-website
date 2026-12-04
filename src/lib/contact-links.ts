import { contact } from "@/config/site";

export const telHref = (phone: string) => `tel:${phone.replace(/[^+0-9]/g, "")}`;

export const contactLinks = {
  email: contact.email ? `mailto:${contact.email}` : null,
  phone: contact.phone ? telHref(contact.phone) : null,
  whatsapp: contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}` : null,
};
