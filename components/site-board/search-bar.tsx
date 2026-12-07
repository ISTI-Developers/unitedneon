"use client"

import { useState } from "react"
import { CaretDownIcon, MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer"
import { cn } from "@/lib/utils"

export type SearchFilters = { where: string; format: string; size: string }
type Option = { value: string; label: string }

type Props = {
  value: SearchFilters
  onChange: (next: SearchFilters) => void
  formats: Option[]
  sizes: Option[]
  resultCount: number
  className?: string
}

const labelOf = (opts: Option[], v: string) => opts.find((o) => o.value === v)?.label ?? ""

const webLabel = "block text-base font-extrabold uppercase text-primary-100"
const webControl =
  "block w-full min-w-0 appearance-none truncate bg-transparent text-xs uppercase text-white/80 outline-none placeholder:text-white/60"

const sheetLabel = "text-xs font-bold uppercase text-primary"

function Chips({
  options,
  value,
  onPick,
}: {
  options: Option[]
  value: string
  onPick: (v: string) => void
}) {
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {options.map((o) => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(o.value)}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-semibold uppercase transition-colors",
              on ? "border-secondary bg-secondary text-white" : "border-secondary/30 hover:bg-secondary/5"
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

// Mobile: a summary pill that opens a bottom sheet | Web: the three-field pill.
export function SearchBar({ value, onChange, formats, sizes, resultCount, className }: Props) {
  const [open, setOpen] = useState(false)

  const set = (patch: Partial<SearchFilters>) => onChange({ ...value, ...patch })
  const clear = () => onChange({ where: "", format: "", size: "" })
  const activeCount = [value.where.trim(), value.format, value.size].filter(Boolean).length

  const summary = [
    value.where.trim() || "Anywhere",
    labelOf(formats, value.format),
    labelOf(sizes, value.size),
  ].join(" · ")

  return (
    <div className={className}>
      {/* mobile: summary pill */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="flex w-full items-center gap-3 rounded-full bg-secondary py-2.5 pl-5 pr-2.5 text-left text-white shadow-lg md:hidden"
      >
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-extrabold uppercase text-primary-100">Find a site</span>
          <span className="block truncate text-[0.7rem] uppercase text-white/70">{summary}</span>
        </span>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-primary-100 text-primary-100">
          <MagnifyingGlassIcon size={18} weight="bold" />
        </span>
      </button>

      {/* web: inline three-field pill */}
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="hidden items-center gap-2 rounded-full bg-secondary py-3 pl-8 pr-3 text-white shadow-lg md:mx-auto md:flex md:max-w-3xl"
      >
        <div className="grid flex-1 grid-cols-3 divide-x divide-white/20">
          <label className="min-w-0 cursor-text pr-6">
            <span className={webLabel}>Where</span>
            <input
              value={value.where}
              onChange={(e) => set({ where: e.target.value })}
              placeholder="City / Region"
              autoComplete="off"
              className={webControl}
            />
          </label>

          <label className="relative min-w-0 cursor-pointer px-6">
            <span className={webLabel}>Format</span>
            <select value={value.format} onChange={(e) => set({ format: e.target.value })} className={cn(webControl, "pr-4")}>
              {formats.map((f) => (
                <option key={f.value} value={f.value} className="text-secondary">
                  {f.label}
                </option>
              ))}
            </select>
            <CaretDownIcon size={12} weight="bold" className="pointer-events-none absolute bottom-0.5 right-6 text-white/60" />
          </label>

          <label className="relative min-w-0 cursor-pointer px-6">
            <span className={webLabel}>Size</span>
            <select value={value.size} onChange={(e) => set({ size: e.target.value })} className={cn(webControl, "pr-4")}>
              {sizes.map((s) => (
                <option key={s.value} value={s.value} className="text-secondary">
                  {s.label}
                </option>
              ))}
            </select>
            <CaretDownIcon size={12} weight="bold" className="pointer-events-none absolute bottom-0.5 right-6 text-white/60" />
          </label>
        </div>

        {/* clear button on filter */}
        {activeCount > 0 ? (
          <button
            type="button"
            onClick={clear}
            aria-label="Clear filters"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-primary-100 text-primary-100 transition-colors hover:bg-primary-100 hover:text-secondary"
          >
            <XIcon size={18} weight="bold" />
          </button>
        ) : (
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-primary-100/60 text-primary-100/80"
          >
            <MagnifyingGlassIcon size={18} weight="bold" />
          </span>
        )}
      </form>

      {/* mobile sheet */}
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent className="max-h-[90dvh] bg-white text-secondary">
          <DrawerTitle className="px-5 pt-4 text-lg text-secondary font-extrabold uppercase">Find a site</DrawerTitle>
          <DrawerDescription className="sr-only">Filter the sites by place, format and size</DrawerDescription>

          <div className="space-y-5 overflow-y-auto px-5 pb-4 pt-3">
            <label className="block">
              <span className={sheetLabel}>Where</span>
              <div className="mt-2 flex items-center gap-2 rounded-xl border border-secondary/30 px-3 focus-within:border-secondary">
                <MagnifyingGlassIcon size={16} className="shrink-0 text-secondary/50" />
                <input
                  value={value.where}
                  onChange={(e) => set({ where: e.target.value })}
                  placeholder="City or region"
                  autoComplete="off"
                  enterKeyHint="search"
                  className="h-11 w-full bg-transparent text-base outline-none"
                />
              </div>
            </label>

            <fieldset>
              <legend className={sheetLabel}>Format</legend>
              <Chips options={formats} value={value.format} onPick={(v) => set({ format: v })} />
            </fieldset>

            <fieldset>
              <legend className={sheetLabel}>Size</legend>
              <Chips options={sizes} value={value.size} onPick={(v) => set({ size: v })} />
            </fieldset>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-secondary/15 px-5 py-4">
            <button
              type="button"
              onClick={clear}
              disabled={activeCount === 0}
              className="text-sm font-semibold underline disabled:opacity-40"
            >
              Clear all
            </button>
            <Button type="button" variant="pill-solid" size="pill-sm" onClick={() => setOpen(false)}>
              {resultCount === 0 ? "No sites match" : `Show ${resultCount} ${resultCount === 1 ? "site" : "sites"}`}
            </Button>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  )
}