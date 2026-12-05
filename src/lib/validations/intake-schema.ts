import { z } from "zod";

export const intakeSchema = z.object({
  category: z.enum(['consulting', 'facility_management', 'conciergerie', 'evenementiel', 'sur_mesure'], {
    required_error: "Veuillez choisir le domaine de service.",
  }),
  service_type: z.string().max(100).optional(),
  description: z.string()
    .min(15, "Veuillez fournir une description plus détaillée (au moins 15 caractères).")
    .max(2000, "La description est trop longue (maximum 2000 caractères)."),
  urgency: z.enum(['standard', 'urgent', 'planned'], {
    required_error: "Veuillez préciser le niveau d'urgence.",
  }),
  location: z.enum(['cotonou', 'calavi', 'portonovo', 'parakou', 'autre_benin', 'diaspora'], {
    required_error: "Veuillez sélectionner la zone géographique.",
  }),
  client_name: z.string().trim()
    .min(2, "Le nom doit comporter au moins 2 caractères.")
    .max(150, "Le nom est trop long."),
  client_phone: z.string().trim()
    .min(8, "Veuillez indiquer un numéro de téléphone/WhatsApp valide.")
    .max(30, "Numéro de téléphone trop long.")
    .regex(/^[0-9+()\s.-]+$/, "Le numéro ne doit contenir que des chiffres, espaces ou +."),
  client_email: z.string().trim().email("Adresse email invalide.").max(150).optional().or(z.literal('')),
  preferred_contact: z.enum(['whatsapp', 'phone', 'email'], {
    required_error: "Veuillez choisir votre canal de contact privilégié.",
  }),
  // Champ piège anti-robots : doit rester vide (masqué pour les humains)
  website: z.string().max(0).optional(),
});

export type IntakeFormData = z.infer<typeof intakeSchema>;
