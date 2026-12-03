"use client";

import { useParams } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/atoms/button";
import { ResultMessage } from "@/components/molecules/result-message";
import en from "@/i18n/dictionaries/en.json";
import ja from "@/i18n/dictionaries/ja.json";
import { cn } from "@/lib/style/cn";
import { paperCard, paperDots } from "@/lib/style/paper";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const { lang } = useParams<{ lang: string }>();
  const dict = (lang === "en" ? en : ja).errorPage;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-1 items-start justify-center px-4 py-16">
      <div className={cn(paperCard, paperDots, "max-w-100")}>
        <ResultMessage
          icon="failed"
          title={dict.title}
          text={dict.description}
        />
        <Button onClick={retry} size="lg" className="mt-6 w-full">
          {dict.retry}
        </Button>
      </div>
    </div>
  );
}
