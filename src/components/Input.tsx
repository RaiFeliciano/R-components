import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { mergeProps, useRender } from "@base-ui/react";

const inputVariants = cva( " bg-background px-5 py-2 w-full outline-0 shadow-reverse rounded-xs",{
  variants:{
    variant:{
      default: "",
      withIcon: "pl-10"
    },
  },
  defaultVariants:{
    variant: "default",
  }
})

interface inputProps 
extends useRender.ComponentProps<'input'>,
VariantProps <typeof inputVariants> {}

export default function Input(props:inputProps) {
  const {className, variant, ...rest} = props
  const mergedProps = mergeProps(rest, {
    className: twMerge(inputVariants({ variant }), className)})
  
    const element = useRender({
      defaultTagName:"input",
      render: props.render,
      props: mergedProps
    })

  return element;
}