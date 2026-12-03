import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { buttonVariants } from "@/components/atoms/button";
import { ResultMessage } from "@/components/molecules/result-message";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { logError } from "@/lib/log/logger";
import { cn } from "@/lib/style/cn";
import { getCompletedSupportAmount } from "@/lib/support/stripe-checkout";
import { interpolate } from "@/lib/text/interpolate";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.support.thanksTitle };
}

async function completedAmount(
  sessionId: string | undefined,
): Promise<number | null> {
  if (!sessionId) return null;
  try {
    return await getCompletedSupportAmount(sessionId);
  } catch (error) {
    logError("warn", "support_session_check_failed", error);
    return null;
  }
}

export default async function SupportThanksPage({
  searchParams,
}: PageProps<"/[lang]/support/thanks">) {
  const [lang, dict, params] = await Promise.all([
    getLocale(),
    getDictionary(),
    searchParams,
  ]);
  const sessionId =
    typeof params.session_id === "string" ? params.session_id : undefined;
  const amount = await completedAmount(sessionId);
  if (amount === null) redirect(`/${lang}/support`);

  return (
    <div className="flex flex-col">
      <ResultMessage
        icon="done"
        title={dict.support.thanksTitle}
        text={interpolate(dict.support.thanksText, {
          amount: interpolate(dict.support.amount, {
            amount: amount.toLocaleString("ja-JP"),
          }),
        })}
        note={dict.support.thanksUse}
      />
      <Link
        href={`/${lang}/records`}
        className={cn(buttonVariants({ size: "lg" }), "mt-7")}
      >
        {dict.support.thanksBack}
      </Link>
    </div>
  );
}
