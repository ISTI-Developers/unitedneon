"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const MEDIUMS = ["Billboard", "LED", "Special Executions"]

function Field({
  label,
  name,
  placeholder,
  type = "text",
  required,
  autoComplete,
}: {
  label: string
  name: string
  placeholder: string
  type?: string
  required?: boolean
  autoComplete?: string
}) {
  return (
    <label className="block">
      <span className="block text-[0.6rem] font-semibold uppercase text-secondary/70">
        {label}
        {required && <span className="text-destructive"> *</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="mt-1 block w-full min-w-0 border-b border-secondary/40 bg-transparent py-[clamp(0.2rem,0.9dvh,0.4rem)] text-xs md:py-2 text-secondary outline-none transition-colors placeholder:text-secondary/40 focus:border-primary md:text-sm"
      />
    </label>
  )
}

// inquiry form: hook the submit handler to your API/email later
export function InquiryForm() {
  const [mediums, setMediums] = useState<string[]>(["Billboard"]) // preselected like the frame
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  const toggle = (m: string) =>
    setMediums((cur) => (cur.includes(m) ? cur.filter((x) => x !== m) : [...cur, m]))

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (mediums.length === 0) {
      setError("Pick at least one medium.")
      return
    }
    setError("")
    // add backend submission logic here
    setSent(true)
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-1 flex-col justify-between px-5 pb-[max(env(safe-area-inset-bottom),clamp(0.75rem,2dvh,1.5rem))] md:justify-start md:px-8 md:pb-12 md:portrait:my-auto lg:px-14">
      <h2 className="text-base font-extrabold uppercase text-primary-100 md:text-lg">
        I&apos;m reaching out about...
      </h2>

      <div className="mt-[clamp(0.5rem,1.2dvh,0.75rem)] grid grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-x-5 gap-y-[clamp(0.5rem,1.6dvh,1rem)] md:mt-4 md:gap-x-12 md:gap-y-6">
        <Field label="Company name" name="company" placeholder="[COMPANY NAME]" required autoComplete="organization" />
        <Field label="Contact person" name="contact" placeholder="[FULL NAME OF INQUIRER]" required autoComplete="name" />
        <Field label="Contact number" name="phone" type="tel" placeholder="[+00 000 000 0000]" required autoComplete="tel" />
        <Field label="Email address" name="email" type="email" placeholder="[name@company.com]" required autoComplete="email" />
      </div>

      <fieldset className="mt-[clamp(0.5rem,1.6dvh,1rem)] md:mt-6">
        <legend className="text-xs font-semibold text-secondary min-[400px]:text-sm">
          Preferred medium <span className="text-destructive">*</span>
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {MEDIUMS.map((m) => {
            const on = mediums.includes(m)
            return (
              <Button
                key={m}
                type="button"
                variant={on ? "pill-solid" : "pill-outline"}
                size="pill-sm"
                aria-pressed={on}
                onClick={() => toggle(m)}
                className={cn(
                  "px-4 normal-case tracking-normal",
                  on && "text-white"
                )}
              >
                {m}
              </Button>
            )
          })}
        </div>
        {error && (
          <p role="alert" className="mt-2 text-xs text-destructive">
            {error}
          </p>
        )}
      </fieldset>

      <div className="mt-[clamp(0.5rem,1.6dvh,1rem)] md:mt-5">
        <Field label="Preferred location(s)" name="locations" placeholder="[CITY/SITE NAME]" />
      </div>

      <label className="mt-[clamp(0.5rem,1.6dvh,1rem)] flex max-h-40 min-h-0 flex-1 flex-col rounded-xl md:block md:max-h-none md:flex-none md:mt-5 border border-secondary/50 px-3 pb-3 pt-2 focus-within:border-primary">
        <span className="block text-[0.6rem] font-semibold uppercase text-secondary/70">Remarks</span>
        <textarea name="remarks" rows={4} className="mt-1 block min-h-8 w-full flex-[1_1_2rem] md:flex-none resize-none bg-transparent text-sm text-secondary outline-none md:h-28" />
      </label>

      <div className="mt-2 flex items-start justify-between gap-4">
        <p className="text-[0.55rem] font-semibold uppercase text-secondary/70">
          <span className="text-destructive">*</span> Required
        </p>
        <Button
          type="submit"
          variant="pill-solid"
          size="pill"
          className="mt-[clamp(0.25rem,1.5dvh,0.75rem)] shadow-md shadow-black/20 md:mt-5"
        >
          Send inquiry
        </Button>
      </div>

      <p aria-live="polite" className="mt-3 text-xs font-semibold text-primary empty:mt-0">
        {sent ? "Thanks! Your inquiry is ready to send. We reply within [24 hrs]." : ""}
      </p>
    </form>
  )
}
