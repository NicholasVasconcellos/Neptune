import React from "react";
import { View } from "react-native";

interface CardProps {
  children?: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <View
      className={`my-1.5 rounded-xl bg-glass p-4 border border-glass-border ${className}`}
    >
      {children}
    </View>
  );
}
