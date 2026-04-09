import React from "react";
import { View, TextInput, Pressable } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useThemeColors } from "@/hooks/useThemeColors";

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  className?: string;
}

export default function SearchBar({
  value,
  onChangeText,
  placeholder = "Search...",
  className = "",
}: SearchBarProps) {
  const colors = useThemeColors();

  return (
    <View
      className={`flex-row items-center gap-2 rounded-2xl bg-glass border border-glass-border px-3 py-2 m-3 ${className}`}
    >
      <Ionicons
        name="search-outline"
        size={20}
        color={colors.onSurfaceVariant}
      />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.outline}
        accessibilityLabel={placeholder}
        className="flex-1 text-sm font-body text-on-surface py-1"
      />
      {value.length > 0 && (
        <Pressable
          onPress={() => onChangeText("")}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
        >
          <Ionicons
            name="close-circle"
            size={18}
            color={colors.onSurfaceVariant}
          />
        </Pressable>
      )}
    </View>
  );
}
