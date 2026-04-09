import { useState, useEffect, forwardRef, useCallback } from "react";
import {
  View,
  TextInput as RNTextInput,
  Platform,
  Keyboard,
} from "react-native";
import { Text, Chip, BottomSheetPicker } from "./ui";
import { useThemeColors } from "@/hooks/useThemeColors";

interface TypeaheadProps {
  array: Record<string, any>[];
  propertyName: string;
  formTitle?: string;
  placeholderText?: string;
  onSelect?: (item: Record<string, any>) => void;
  onChangeText?: (text: string) => void;
  value?: string;
  allowsNew?: boolean;
  showOnEmpty?: boolean;
  containerClassName?: string;
}

const Typeahead = forwardRef<RNTextInput, TypeaheadProps>(
  (
    {
      array,
      propertyName,
      formTitle,
      placeholderText,
      onSelect,
      onChangeText: onChangeTextProp,
      value,
      allowsNew = true,
      showOnEmpty = false,
      containerClassName,
    },
    ref,
  ) => {
    const colors = useThemeColors();
    const [inputValue, setInputValue] = useState(value ?? "");
    const [sheetVisible, setSheetVisible] = useState(false);
    const [isNew, setIsNew] = useState(false);
    const [hasNoMatch, setHasNoMatch] = useState(false);

    useEffect(() => {
      if (value !== undefined) setInputValue(value);
    }, [value]);

    const onFocus = () => {
      setSheetVisible(true);
    };

    const onChangeText = (currText: string) => {
      setInputValue(currText);
      onChangeTextProp?.(currText);

      if (!currText || currText.trim() === "") {
        setIsNew(false);
        setHasNoMatch(false);
        return;
      }

      const currTextLower = currText.toLowerCase();
      let exactMatch = false;
      const matches = array.filter((entry) => {
        const entryLower = entry[propertyName].toLowerCase();
        if (entryLower === currTextLower) exactMatch = true;
        return entryLower.includes(currTextLower);
      });

      setIsNew(!exactMatch && allowsNew);
      setHasNoMatch(!exactMatch && !allowsNew && matches.length === 0);
    };

    const onOptionSelect = useCallback(
      (item: Record<string, any>) => {
        setInputValue(item[propertyName]);
        setSheetVisible(false);
        setIsNew(false);
        onSelect?.(item);
      },
      [onSelect, propertyName],
    );

    const handleSheetSearch = useCallback(
      (text: string) => {
        setInputValue(text);
        onChangeTextProp?.(text);
      },
      [onChangeTextProp],
    );

    const borderClass = hasNoMatch
      ? "border-error"
      : "border-outline-variant";

    return (
      <View className={`my-1.5 ${containerClassName ?? ""}`}>
        <View>
          {formTitle && (
            <Text variant="label-sm" className="mb-1 ml-1">
              {formTitle}
            </Text>
          )}
          <View
            className={`flex-row items-center rounded-xl border ${borderClass} bg-glass px-3`}
          >
            <RNTextInput
              ref={ref}
              value={inputValue}
              onChangeText={onChangeText}
              onFocus={onFocus}
              placeholder={placeholderText}
              placeholderTextColor={colors.outline}
              className="flex-1 py-3 text-sm font-body text-on-surface"
            />
            {isNew && <Chip label="New" compact className="ml-1" />}
          </View>
          {hasNoMatch && (
            <Text variant="body-sm" className="mt-1 ml-1 text-error">
              No matching entry
            </Text>
          )}
        </View>
        <BottomSheetPicker
          visible={sheetVisible}
          onDismiss={() => setSheetVisible(false)}
          title={formTitle}
          items={array}
          propertyName={propertyName}
          searchValue={inputValue}
          onSearchChange={handleSheetSearch}
          onSelect={onOptionSelect}
          allowsNew={allowsNew}
        />
      </View>
    );
  },
);

Typeahead.displayName = "Typeahead";

export default Typeahead;
