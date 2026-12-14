"use client"

import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export function Polaroid({
  tilt = 0,
  className,
  children,
}: {
  tilt?: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 40, rotate: tilt * 3 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={{ rotate: 0, scale: 1.04 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: "spring", stiffness: 140, damping: 18 }}
      className={cn("bg-white p-2 pb-8 shadow-xl md:p-3 md:pb-12", className)}
    >
      {children}
    </motion.figure>
  )
}
