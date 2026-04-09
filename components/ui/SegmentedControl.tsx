import React from "react";
import { View, Pressable } from "react-native";
import Text from "./Text";

interface Option {
  value: string;
  label: string;
}

interface SegmentedControlProps {
  options: Option[];
  selected: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function SegmentedControl({
  options,
  selected,
  onChange,
  className = "",
}: SegmentedControlProps) {
  return (
    <View
      accessibilityRole="tablist"
      className={`flex-row rounded-lg bg-surface-container overflow-hidden border border-outline-variant ${className}`}
    >
      {options.map((option) => {
        const isActive = selected === option.value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            className={`flex-1 items-center py-2.5 px-3 ${
              isActive ? "bg-primary/20" : ""
            }`}
          >
            <Text
              variant="body-sm"
              className={`font-medium ${
                isActive ? "text-primary" : "text-on-surface-variant"
              }`}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
