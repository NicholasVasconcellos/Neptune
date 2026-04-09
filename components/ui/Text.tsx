import React from "react";
import { Text as RNText, type TextProps as RNTextProps } from "react-native";

const variantClasses = {
  body: "font-body text-sm text-on-surface",
  "body-sm": "font-body text-xs text-on-surface",
  label:
    "font-body-semibold text-[10px] text-on-surface-variant uppercase tracking-[0.2em]",
  "label-sm": "font-body-medium text-[11px] text-on-surface-variant",
  title: "font-headline text-lg font-bold text-on-surface",
  headline: "font-headline text-2xl font-bold text-on-surface",
  display: "font-headline text-5xl font-bold text-on-surface",
} as const;

export type TextVariant = keyof typeof variantClasses;

interface TextProps extends RNTextProps {
  variant?: TextVariant;
  className?: string;
}

export default function Text({
  variant = "body",
  className = "",
  ...props
}: TextProps) {
  return (
    <RNText
      className={`${variantClasses[variant]} ${className}`}
      {...props}
    />
  );
}
