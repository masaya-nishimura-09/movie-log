"use client";

import { useState } from "react";
import type { ActionResult } from "@/actions/action-result";
import { Button } from "@/components/atoms/button";
import { FormAlert } from "@/components/atoms/form-alert";
import { Input } from "@/components/atoms/input";
import { phrases } from "@/components/atoms/phrases";
import { FormField } from "@/components/molecules/form-field";
import { useFormSubmit } from "@/hooks/use-form-submit";
import type { Dictionary } from "@/i18n/get-dictionary";
import { cn } from "@/lib/style/cn";
import { formStack } from "@/lib/style/paper";
import { dictMessage } from "@/lib/text/dict-message";
import { interpolate } from "@/lib/text/interpolate";
import { customChoice, supportPresetAmounts } from "@/schemas/support/support";

type SupportFormProps = {
  action: (
    previous: ActionResult<never> | undefined,
    formData: FormData,
  ) => Promise<ActionResult<never>>;
  dict: Dictionary["support"];
};

export function SupportForm({ action, dict }: SupportFormProps) {
  const { failure, pending, submit } = useFormSubmit(action);
  const [choice, setChoice] = useState<string>();
  const fieldError = (name: string) =>
    dictMessage(dict, failure?.errors?.[name]?.[0]);

  return (
    <form onSubmit={submit} noValidate className={cn(formStack, "mt-6")}>
      {failure && !failure.errors && (
        <FormAlert>
          {dictMessage(dict, failure.messageKey) ?? dict.unexpectedError}
        </FormAlert>
      )}
      <fieldset className="flex flex-col">
        <legend className="sr-only">{dict.amountLabel}</legend>
        <div className="grid grid-cols-2 gap-2.5">
          {[...supportPresetAmounts.map(String), customChoice].map((value) => (
            <label
              key={value}
              className="flex h-11 cursor-pointer items-center justify-center rounded-[10px] font-semibold text-[15px] text-paper-ink shadow-[inset_0_0_0_1px_rgb(10_41_71/0.22)] has-checked:bg-(--navy) has-checked:text-(--beige) has-checked:shadow-none has-focus-visible:ring-2 has-focus-visible:ring-ring"
            >
              <input
                type="radio"
                name="choice"
                value={value}
                checked={choice === value}
                onChange={() => setChoice(value)}
                className="sr-only"
              />
              {value === customChoice
                ? dict.custom
                : interpolate(dict.amount, {
                    amount: Number(value).toLocaleString("ja-JP"),
                  })}
            </label>
          ))}
        </div>
        {fieldError("choice") && (
          <p
            className="mt-1 text-center text-destructive-foreground text-xs"
            role="alert"
          >
            {fieldError("choice")}
          </p>
        )}
      </fieldset>
      {choice === customChoice && (
        <FormField
          label={dict.customAmountLabel}
          htmlFor="customAmount"
          hint={dict.customAmountHint}
          error={fieldError("customAmount")}
        >
          <Input
            id="customAmount"
            name="customAmount"
            inputMode="numeric"
            autoComplete="off"
            placeholder="500"
            aria-invalid={fieldError("customAmount") ? true : undefined}
          />
        </FormField>
      )}
      <p className="mt-3 text-muted-foreground text-xs leading-5!">
        {phrases(dict.stripeNote)}
      </p>
      <Button
        type="submit"
        size="lg"
        className="mt-4!"
        pending={pending}
        pendingLabel={dict.submitting}
      >
        {dict.submit}
      </Button>
    </form>
  );
}
