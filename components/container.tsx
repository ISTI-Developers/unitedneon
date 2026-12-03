import { cn } from "@/lib/utils"

// Same side padding + max width everywhere, so sections line up.
export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 md:px-8", className)} {...props} />
}
