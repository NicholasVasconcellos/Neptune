import React, { useCallback, useMemo, useRef, useEffect } from "react";
import { View, Pressable } from "react-native";
import {
  BottomSheetModal,
  BottomSheetFlatList,
  BottomSheetTextInput,
} from "@gorhom/bottom-sheet";
import Ionicons from "@expo/vector-icons/Ionicons";
import Text from "./Text";
import { useThemeColors } from "@/hooks/useThemeColors";

interface BottomSheetPickerProps {
  visible: boolean;
  onDismiss: () => void;
  title?: string;
  items: Record<string, any>[];
  propertyName: string;
  searchValue: string;
  onSearchChange: (text: string) => void;
  onSelect: (item: Record<string, any>) => void;
  allowsNew?: boolean;
}

export default function BottomSheetPicker({
  visible,
  onDismiss,
  title,
  items,
  propertyName,
  searchValue,
  onSearchChange,
  onSelect,
  allowsNew = false,
}: BottomSheetPickerProps) {
  const colors = useThemeColors();
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ["50%", "75%"], []);

  useEffect(() => {
    if (visible) {
      bottomSheetRef.current?.present();
    } else {
      bottomSheetRef.current?.dismiss();
    }
  }, [visible]);

  const handleDismiss = useCallback(() => {
    onDismiss();
  }, [onDismiss]);

  const searchLower = searchValue.toLowerCase();
  const filtered = items.filter((item) =>
    item[propertyName].toLowerCase().includes(searchLower),
  );
  const hasExactMatch = items.some(
    (item) => item[propertyName].toLowerCase() === searchLower,
  );
  const showCreateNew =
    allowsNew && searchValue.trim() !== "" && !hasExactMatch;

  const renderItem = useCallback(
    ({ item }: { item: Record<string, any> }) => (
      <Pressable
        onPress={() => onSelect(item)}
        className="px-4 py-3.5 border-b border-outline-variant"
        style={({ pressed }) => (pressed ? { opacity: 0.7 } : undefined)}
      >
        <Text variant="body">{item[propertyName]}</Text>
      </Pressable>
    ),
    [onSelect, propertyName],
  );

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      index={0}
      snapPoints={snapPoints}
      onDismiss={handleDismiss}
      backgroundStyle={{
        backgroundColor: colors.surfaceContainerHigh,
        borderWidth: 1,
        borderColor: colors.glassBorder,
      }}
      handleIndicatorStyle={{ backgroundColor: colors.outlineVariant }}
    >
      <View className="px-4 pb-2">
        {title && (
          <Text variant="title" className="mb-3">
            {title}
          </Text>
        )}
        <View className="flex-row items-center gap-2 rounded-xl bg-glass border border-glass-border px-3 py-2 mb-2">
          <Ionicons
            name="search-outline"
            size={18}
            color={colors.onSurfaceVariant}
          />
          <BottomSheetTextInput
            value={searchValue}
            onChangeText={onSearchChange}
            placeholder="Search..."
            placeholderTextColor={colors.outline}
            style={{
              flex: 1,
              fontSize: 14,
              color: colors.onSurface,
              paddingVertical: 4,
              fontFamily: "Manrope_400Regular",
            }}
          />
        </View>
      </View>
      <BottomSheetFlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        ListHeaderComponent={
          showCreateNew ? (
            <Pressable
              onPress={() =>
                onSelect({ [propertyName]: searchValue, id: `new_${searchValue}` })
              }
              className="px-4 py-3.5 border-b border-outline-variant flex-row items-center gap-2"
              style={({ pressed }) =>
                pressed ? { opacity: 0.7 } : undefined
              }
            >
              <Ionicons
                name="add-circle-outline"
                size={18}
                color={colors.primary}
              />
              <Text variant="body" className="text-primary">
                Create "{searchValue}"
              </Text>
            </Pressable>
          ) : null
        }
        ListEmptyComponent={
          !showCreateNew ? (
            <View className="items-center py-8">
              <Text variant="body" className="text-on-surface-variant">
                No results
              </Text>
            </View>
          ) : null
        }
      />
    </BottomSheetModal>
  );
}
