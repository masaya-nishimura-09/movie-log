"use client";

import { Check } from "lucide-react";
import type { ActionResult } from "@/actions/action-result";
import { resendVerificationEmailAction } from "@/actions/user/resend-verification-email";
import { Button } from "@/components/atoms/button";
import { FormAlert } from "@/components/atoms/form-alert";
import { Input } from "@/components/atoms/input";
import { phrases } from "@/components/atoms/phrases";
import { TextLink } from "@/components/atoms/text-link";
import { CountedInput } from "@/components/molecules/counted-input";
import { FormField } from "@/components/molecules/form-field";
import { PasswordInput } from "@/components/molecules/password-input";
import { ResendButton } from "@/components/molecules/resend-button";
import { ResultMessage } from "@/components/molecules/result-message";
import { TurnstileWidget } from "@/components/molecules/turnstile-widget";
import { useFormSubmit } from "@/hooks/use-form-submit";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/locales";
import { formStack } from "@/lib/style/paper";
import { dictMessage } from "@/lib/text/dict-message";
import { interpolateNode } from "@/lib/text/interpolate-node";

type RegisterFormProps = {
  lang: Locale;
  siteKey: string | undefined;
  action: (
    previous: ActionResult<{ email: string }> | undefined,
    formData: FormData,
  ) => Promise<ActionResult<{ email: string }>>;
  dict: Dictionary["register"];
  passwordDict: Dictionary["passwordInput"];
  resendDict: Dictionary["resendVerification"];
  counterTemplate: string;
};

export function RegisterForm({
  lang,
  siteKey,
  action,
  dict,
  passwordDict,
  resendDict,
  counterTemplate,
}: RegisterFormProps) {
  const { state, failure, pending, submit } = useFormSubmit(action);

  if (state?.success) {
    const [sentBefore = "", sentAfter = ""] = dict.sentText.split("{email}");
    return (
      <div className="flex flex-col gap-7">
        <ResultMessage
          icon="mail"
          title={dict.sentTitle}
          text={
            <>
              {phrases(sentBefore)}
              <span className="break-all font-medium text-foreground">
                {state.data.email}
              </span>
              {phrases(sentAfter)}
            </>
          }
          note={dict.sentNote}
        />
        <ResendButton
          scope="verification"
          email={state.data.email}
          send={(email) => resendVerificationEmailAction(lang, email)}
          dict={resendDict}
          coolingDown
        />
        <TextLink href={`/${lang}/login`} className="self-center text-sm">
          {dict.sentToLogin}
        </TextLink>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col">
        <h1 className="font-bold font-display text-foreground text-lg leading-7">
          {dict.title}
        </h1>
        <p className="mt-1.5 text-muted-foreground text-xs leading-5.5!">
          {phrases(dict.description)}
        </p>
      </div>
      <form onSubmit={submit} noValidate className={formStack}>
        {failure && !failure.errors && (
          <FormAlert>
            {dictMessage(dict, failure.messageKey) ?? dict.unexpectedError}
          </FormAlert>
        )}
        <FormField
          label={dict.username}
          htmlFor="username"
          error={failure?.errors?.username && dict.usernameError}
        >
          <CountedInput
            id="username"
            name="username"
            autoComplete="nickname"
            maxLength={100}
            required
            counterTemplate={counterTemplate}
          />
        </FormField>
        <FormField
          label={dict.email}
          htmlFor="email"
          error={failure?.errors?.email && dict.emailError}
        >
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </FormField>
        <FormField
          label={dict.password}
          htmlFor="password"
          hint={dict.passwordHint}
          error={failure?.errors?.password && dict.passwordError}
        >
          <PasswordInput
            id="password"
            name="password"
            autoComplete="new-password"
            minLength={8}
            maxLength={72}
            required
            showLabel={passwordDict.show}
            hideLabel={passwordDict.hide}
          />
        </FormField>
        <div className="flex flex-col">
          <label className="flex items-center gap-2 font-medium text-sm">
            <span className="relative grid size-4.25 shrink-0 place-items-center">
              <input
                type="checkbox"
                name="agreedToTerms"
                required
                className="peer size-full appearance-none rounded-[5px] border-[1.5px] border-[rgb(10_41_71/0.55)] bg-transparent outline-none checked:border-selected-border checked:bg-selected-border focus-visible:ring-2 focus-visible:ring-ring"
              />
              <Check
                className="pointer-events-none absolute size-3 text-primary-foreground opacity-0 peer-checked:opacity-100"
                strokeWidth={3}
                aria-hidden
              />
            </span>
            <span>
              {interpolateNode(dict.agreeTerms, {
                terms: (
                  <TextLink href={`/${lang}/terms`} target="_blank">
                    {dict.termsLink}
                  </TextLink>
                ),
              })}
            </span>
          </label>
          <p className="text-muted-foreground text-xs">
            {interpolateNode(dict.privacyNote, {
              privacy: (
                <TextLink href={`/${lang}/privacy`} target="_blank">
                  {dict.privacyLink}
                </TextLink>
              ),
            })}
          </p>
        </div>
        <TurnstileWidget lang={lang} siteKey={siteKey} failure={failure} />
        <Button
          type="submit"
          size="lg"
          className="mt-1 w-full"
          pending={pending}
          pendingLabel={dict.submitting}
        >
          {dict.submit}
        </Button>
        <p className="text-center text-muted-foreground text-sm">
          {dict.toLoginPrompt}{" "}
          <TextLink href={`/${lang}/login`}>{dict.toLogin}</TextLink>
        </p>
      </form>
    </>
  );
}
