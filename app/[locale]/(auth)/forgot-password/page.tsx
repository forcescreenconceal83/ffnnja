// free signals: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "auth" });
  return {
    title: t("forgotPasswordTitle"),
    description: t("forgotPasswordBody"),
  };
}

export default async function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
