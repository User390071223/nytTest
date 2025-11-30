"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"

import { cn } from "@/lib/utils"
import { useState } from "react"

type SliderProps = React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> & {
  hidethumb?: boolean
  thumbClassName?: string
}

const Slider = React.forwardRef<React.ComponentRef<typeof SliderPrimitive.Root>,SliderProps>(({ className, hidethumb, thumbClassName, ...props }, ref) => {
  const [hovered, setHovered] = useState(false)

  return (
    <SliderPrimitive.Root
      ref={ref}
      className={cn(
        "relative flex w-full touch-none select-none items-center",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} className={`relative h-2 w-full grow overflow-hidden rounded-full bg-gray-500`}>
        <SliderPrimitive.Range className={`absolute h-full ${hovered ? "bg-green-500" : "bg-gray-300"}`} />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        className={cn(
          `${!hovered && hidethumb ? "hover:opacity-100 opacity-0 block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" : "block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"}`,
          thumbClassName
        )}
      />
    </SliderPrimitive.Root>
  )
})
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }