"use client";

import { useState, type FormEvent } from "react";
import { forms, validate, type Field, type FormKind } from "@/lib/forms";
import { ArrowIcon, CheckIcon } from "./icons";

type Status = "idle" | "sending" | "sent" | "error";

export function InquiryForm({
  kind,
  submitLabel,
  successTitle,
  successText,
}: {
  kind: FormKind;
  submitLabel: string;
  successTitle: string;
  successText: string;
}) {
  const fields = forms[kind].fields;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const check = validate(fields, data);
    setErrors(check.errors);
    if (!check.ok) {
      const first = fields.find((f) => check.errors[f.name]);
      if (first) document.getElementById(`${kind}-${first.name}`)?.focus();
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: Record<string, string> };
      if (res.ok && json.ok) {
        setStatus("sent");
        return;
      }
      if (json.errors) setErrors(json.errors);
      setMessage(json.error ?? "Please check the highlighted fields.");
      setStatus("error");
    } catch {
      setMessage("Network error — please try again or call us.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="card flex flex-col items-center p-10 text-center sm:p-14">
        <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/40 text-gold">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="mt-8 font-display text-3xl text-ivory">{successTitle}</h3>
        <p className="mt-4 max-w-md text-smoke">{successText}</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-ghost mt-10">
          ← Back
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card p-6 sm:p-10">
      {/* Honeypot for bots — hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        {fields.map((f) => (
          <FormField key={f.name} id={`${kind}-${f.name}`} field={f} error={errors[f.name]} />
        ))}
      </div>

      {status === "error" && message && (
        <p role="alert" className="mt-6 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {message}
        </p>
      )}

      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-smoke">
          <span className="text-gold">*</span> Required fields
        </p>
        <button type="submit" disabled={status === "sending"} className="btn-gold w-full disabled:opacity-60 sm:w-auto">
          {status === "sending" ? "Sending…" : submitLabel}
          {status !== "sending" && <ArrowIcon className="h-4 w-4" />}
        </button>
      </div>
    </form>
  );
}

function FormField({ id, field: f, error }: { id: string; field: Field; error?: string }) {
  const describedBy = error ? `${id}-error` : undefined;
  const common = {
    id,
    name: f.name,
    required: f.required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: `field ${error ? "!border-red-400/60" : ""}`,
  };
  const label = (
    <>
      {f.label}
      {f.required && <span className="text-gold"> *</span>}
    </>
  );

  return (
    <div className={f.span === 2 || f.type === "textarea" ? "sm:col-span-2" : ""}>
      {f.type === "radio" ? (
        <fieldset>
          <legend className="label">{label}</legend>
          <div className="flex flex-wrap gap-3">
            {f.options!.map((o, i) => (
              <label
                key={o}
                className="flex cursor-pointer items-center gap-3 rounded-full border border-white/10 px-5 py-3 text-sm text-ivory/85 has-[:checked]:border-gold has-[:checked]:text-gold"
              >
                <input type="radio" name={f.name} value={o} defaultChecked={i === 0} className="accent-[#ac9d72]" />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <>
          <label htmlFor={id} className="label">
            {label}
          </label>
          {f.type === "textarea" ? (
            <textarea {...common} rows={5} />
          ) : f.type === "select" ? (
            <select {...common} defaultValue="" className={`${common.className} appearance-none`}>
              <option value="">Select one option</option>
              {f.options!.map((o) => (
                <option key={o} value={o} className="bg-ink">
                  {o}
                </option>
              ))}
            </select>
          ) : (
            <input
              {...common}
              type={f.type}
              autoComplete={f.autoComplete}
              inputMode={f.type === "number" ? "numeric" : undefined}
              min={f.type === "number" ? 1 : undefined}
              className={`${common.className} [color-scheme:dark]`}
            />
          )}
        </>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
