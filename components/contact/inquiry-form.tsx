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
        className="mt-1 block w-full min-w-0 border-b border-secondary/40 bg-transparent py-2 text-xs text-secondary outline-none transition-colors placeholder:text-secondary/40 focus:border-primary md:text-sm"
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
    <form onSubmit={onSubmit} className="px-5 pb-8 md:px-14 md:pb-12">
      <h2 className="text-base font-extrabold uppercase text-primary-100 md:text-lg">
        I&apos;m reaching out about...
      </h2>

      <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-5 md:gap-x-12 md:gap-y-6">
        <Field label="Company name" name="company" placeholder="[COMPANY NAME]" required autoComplete="organization" />
        <Field label="Contact person" name="contact" placeholder="[FULL NAME OF INQUIRER]" required autoComplete="name" />
        <Field label="Contact number" name="phone" type="tel" placeholder="[+00 000 000 0000]" required autoComplete="tel" />
        <Field label="Email address" name="email" type="email" placeholder="[name@company.com]" required autoComplete="email" />
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-secondary">
          Preferred medium <span className="text-destructive">*</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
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

      <div className="mt-5">
        <Field label="Preferred location(s)" name="locations" placeholder="[CITY/SITE NAME]" />
      </div>

      <label className="mt-5 block rounded-xl border border-secondary/50 px-3 pb-3 pt-2 focus-within:border-primary">
        <span className="block text-[0.6rem] font-semibold uppercase text-secondary/70">Remarks</span>
        <textarea name="remarks" rows={4} className="mt-1 block h-24 w-full resize-none bg-transparent text-sm text-secondary outline-none md:h-28" />
      </label>

      <div className="mt-2 flex items-start justify-between gap-4">
        <p className="text-[0.55rem] font-semibold uppercase text-secondary/70">
          <span className="text-destructive">*</span> Required
        </p>
        <Button
          type="submit"
          variant="pill-solid"
          size="pill"
          className="mt-3 shadow-md shadow-black/20 md:mt-5"
        >
          Send inquiry
        </Button>
      </div>

      <p aria-live="polite" className="mt-3 text-xs font-semibold text-primary">
        {sent ? "Thanks! Your inquiry is ready to send. We reply within [24 hrs]." : ""}
      </p>
    </form>
  )
}
