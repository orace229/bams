import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Espace Administration & Call Center — BAMS Bénin",
  description: "Portail d'administration sécurisé pour la gestion opérationnelle et le suivi des demandes du Call Center BAMS.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
