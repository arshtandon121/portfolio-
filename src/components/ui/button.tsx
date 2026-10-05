import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap cursor-pointer text-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:pointer-events-none disabled:opacity-50 motion-safe:hover:scale-[1.03] motion-safe:transition-transform",
  {
    variants: {
      variant: {
        glass: "liquid-glass rounded-full",
        quiet:
          "rounded-full text-sm text-muted-foreground hover:text-foreground",
      },
      size: {
        default: "min-h-11 px-6 py-2.5 text-sm",
        lg: "min-h-11 px-14 py-5 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "glass",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }
