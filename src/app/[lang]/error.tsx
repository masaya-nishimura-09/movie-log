"use client";

import { useParams } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/atoms/button";
import { ResultMessage } from "@/components/molecules/result-message";
import { CoverScreen } from "@/components/organisms/cover-screen";
import en from "@/i18n/dictionaries/en.json";
import ja from "@/i18n/dictionaries/ja.json";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const { lang } = useParams<{ lang: string }>();
  const dict = lang === "en" ? en : ja;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <CoverScreen homeHref={`/${lang}`} brandName={dict.brand.name}>
      <ResultMessage
        icon="failed"
        title={dict.errorPage.title}
        text={dict.errorPage.description}
      />
      <Button onClick={retry} size="lg" className="mt-6 w-full">
        {dict.errorPage.retry}
      </Button>
    </CoverScreen>
  );
}
