import { cn } from "@/lib/utils"

// Small blue pill label on top
export function SectionTag({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-primary pl-3 pr-[calc(0.75rem-0.05em)] py-1.5 text-[0.77rem] font-semibold uppercase tracking-wider text-primary-foreground",
        className
      )}
      {...props}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-secondary" />
      {children}
    </span>
  )
}
