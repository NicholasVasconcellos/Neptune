import React from "react";
import {
  Modal as RNModal,
  View,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Text from "./Text";
import { useThemeColors } from "@/hooks/useThemeColors";

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
  className?: string;
}

export default function Modal({
  visible,
  onClose,
  title,
  children,
  className = "",
}: ModalProps) {
  const colors = useThemeColors();

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        className="flex-1 justify-center p-6"
        style={{ backgroundColor: colors.overlay }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Backdrop: tap outside modal card to dismiss keyboard + close */}
        <Pressable
          className="absolute inset-0"
          onPress={() => {
            Keyboard.dismiss();
            onClose();
          }}
        />
        <View
          className={`rounded-3xl p-4 max-h-[85%] border border-glass-border ${className}`}
          style={{ backgroundColor: colors.surfaceContainerHigh }}
          // Prevent taps inside the card from propagating to the backdrop
          onStartShouldSetResponder={() => true}
        >
          {title && (
            <View className="flex-row items-center justify-between mb-2">
              <Text variant="title">{title}</Text>
              <Pressable
                onPress={onClose}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Close"
              >
                <Ionicons
                  name="close"
                  size={24}
                  color={colors.onSurface}
                />
              </Pressable>
            </View>
          )}
          {children}
        </View>
      </KeyboardAvoidingView>
    </RNModal>
  );
}
