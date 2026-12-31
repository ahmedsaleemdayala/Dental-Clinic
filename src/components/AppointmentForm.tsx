"use client";

import { useSearchParams } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { timePeriodLabels, type TimePeriod } from "@/data/clinic";
import { isServiceSlug, services } from "@/data/services";
import {
  getEarliestDate,
  getPeriods,
  NAME_MAX_LENGTH,
  NOTE_MAX_LENGTH,
  parseIsoDate,
  toIsoDate,
  validateAppointment,
  type AppointmentErrors,
  type AppointmentValues,
} from "@/lib/appointment";
import { formatLongDate } from "@/lib/format";
import { buildAppointmentMessage, buildWhatsAppLink } from "@/lib/whatsapp";

const fieldOrder = ["name", "service", "date", "period", "note"] as const;
const allPeriods: readonly TimePeriod[] = ["morning", "afternoon"];

const inputClassName =
  "mt-2 block min-h-12 w-full rounded-xl border border-field bg-canvas px-4 py-2 text-base aria-invalid:border-2 aria-invalid:border-danger";
const buttonClassName =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-2 text-center font-semibold transition-colors";

interface Handoff {
  message: string;
  link: string;
}

export function AppointmentForm() {
  const requestedService = useSearchParams().get("service");
  const linkedService = isServiceSlug(requestedService) ? requestedService : "";

  const [entries, setEntries] = useState<Partial<AppointmentValues>>({});
  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [handoff, setHandoff] = useState<Handoff | null>(null);
  const [earliestDate] = useState(() => getEarliestDate(new Date()));
  const formRef = useRef<HTMLFormElement>(null);

  // The service from the link applies until the visitor chooses one.
  const values: AppointmentValues = {
    name: "",
    service: linkedService,
    date: "",
    period: "",
    note: "",
    ...entries,
  };

  const chosenDate = parseIsoDate(values.date);
  const openPeriods = chosenDate ? getPeriods(chosenDate) : [];
  const offeredPeriods = openPeriods.length > 0 ? openPeriods : allPeriods;

  function update(field: keyof AppointmentValues, value: string) {
    const changes: Partial<AppointmentValues> = { [field]: value };

    if (field === "date") {
      const date = parseIsoDate(value);
      const periods = date ? getPeriods(date) : [];
      const isStillOffered = periods.some((period) => period === values.period);
      if (periods.length > 0 && !isStillOffered) changes.period = "";
    }

    setEntries((current) => ({ ...current, ...changes }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setHandoff(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateAppointment(values, new Date());

    if (!result.ok) {
      setErrors(result.errors);
      setHandoff(null);
      const firstInvalid = fieldOrder.find((field) => result.errors[field]);
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    const message = buildAppointmentMessage(result.request);
    const link = buildWhatsAppLink(message);
    setErrors({});
    setHandoff({ message, link });
    window.open(link, "_blank", "noopener,noreferrer");
  }

  function describedBy(field: keyof AppointmentValues, hintId?: string) {
    const ids = [hintId, errors[field] && `${field}-error`].filter(Boolean);
    return ids.length > 0 ? ids.join(" ") : undefined;
  }

  return (
    <>
      <form
        ref={formRef}
        noValidate
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <Field id="name" label="Your name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={NAME_MAX_LENGTH}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={inputClassName}
          />
        </Field>

        <Field id="service" label="Service" error={errors.service}>
          <select
            id="service"
            name="service"
            required
            value={values.service}
            onChange={(event) => update("service", event.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={describedBy("service")}
            className={inputClassName}
          >
            <option value="">Choose a service</option>
            {services.map(({ slug, name }) => (
              <option key={slug} value={slug}>
                {name}
              </option>
            ))}
            <option value="not-sure">Not sure</option>
          </select>
        </Field>

        <Field
          id="date"
          label="Preferred date"
          hint={`The earliest date you can request is ${formatLongDate(earliestDate)}. For anything sooner, contact the clinic directly.`}
          error={errors.date}
        >
          <input
            id="date"
            name="date"
            type="date"
            required
            min={toIsoDate(earliestDate)}
            value={values.date}
            onChange={(event) => update("date", event.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={describedBy("date", "date-hint")}
            className={inputClassName}
          />
        </Field>

        <fieldset aria-describedby={describedBy("period")}>
          <legend className="font-semibold">Preferred time</legend>
          <div className="mt-2 flex flex-wrap gap-3">
            {offeredPeriods.map((period) => (
              <label
                key={period}
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-field px-4 py-2 has-checked:border-brand has-checked:bg-mist"
              >
                <input
                  type="radio"
                  name="period"
                  value={period}
                  required
                  checked={values.period === period}
                  onChange={() => update("period", period)}
                  className="size-5 accent-brand"
                />
                {timePeriodLabels[period]}
              </label>
            ))}
          </div>
          <FieldError id="period-error" message={errors.period} />
        </fieldset>

        <Field
          id="note"
          label="Note (optional)"
          hint={`Up to ${NOTE_MAX_LENGTH} characters. Please do not include sensitive medical details.`}
          error={errors.note}
        >
          <textarea
            id="note"
            name="note"
            rows={4}
            maxLength={NOTE_MAX_LENGTH}
            value={values.note}
            onChange={(event) => update("note", event.target.value)}
            aria-invalid={Boolean(errors.note)}
            aria-describedby={describedBy("note", "note-hint")}
            className={inputClassName}
          />
          <p className="mt-1 text-sm text-muted tabular-nums">
            {values.note.length} of {NOTE_MAX_LENGTH} characters used
          </p>
        </Field>

        <div>
          <button
            type="submit"
            className={`${buttonClassName} w-full bg-brand text-white hover:bg-brand-dark sm:w-auto`}
          >
            Continue in WhatsApp
          </button>
          <p className="mt-3 text-muted">
            WhatsApp opens in a new tab with your message ready. Nothing is sent
            until you press send there.
          </p>
        </div>
      </form>
      {handoff && <HandoffPanel key={handoff.link} {...handoff} />}
    </>
  );
}

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}

function Field({ id, label, hint, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-muted">
          {hint}
        </p>
      )}
      {children}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 font-medium text-danger">
      {message}
    </p>
  );
}

function HandoffPanel({ message, link }: Handoff) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [copyStatus, setCopyStatus] = useState("");

  // Moving focus announces the panel and brings it into view.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopyStatus("Message copied.");
    } catch {
      setCopyStatus(
        "Your browser blocked copying. Select the message above and copy it.",
      );
    }
  }

  return (
    <section
      aria-labelledby="handoff-heading"
      className="mt-8 rounded-card bg-mist p-5 sm:p-6"
    >
      <h3
        id="handoff-heading"
        ref={headingRef}
        tabIndex={-1}
        className="text-xl font-semibold outline-none"
      >
        Now press send in WhatsApp
      </h3>
      <p className="mt-2">
        Your request reaches the clinic only after you send the message in
        WhatsApp. The appointment is not confirmed until the clinic replies.
      </p>
      <p className="mt-4 font-semibold">Your message</p>
      <p className="mt-2 rounded-xl border border-line bg-canvas p-4 wrap-anywhere whitespace-pre-wrap">
        {message}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonClassName} bg-brand text-white hover:bg-brand-dark`}
        >
          Open WhatsApp again
        </a>
        <button
          type="button"
          onClick={copyMessage}
          className={`${buttonClassName} border-2 border-brand bg-canvas text-brand hover:bg-mist`}
        >
          Copy message
        </button>
      </div>
      <p role="status" className="mt-3">
        {copyStatus}
      </p>
    </section>
  );
}
