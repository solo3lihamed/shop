import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  runOnJS,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

interface AnimatedSearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  value?: string;
  onChangeText?: (text: string) => void;
}

export default function AnimatedSearchBar({
  placeholder = "Search...",
  onSearch,
  onFocus,
  onBlur,
  value,
  onChangeText,
}: AnimatedSearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState(value || "");
  
  const focusAnimation = useSharedValue(0);
  const searchIconScale = useSharedValue(1);
  const clearButtonScale = useSharedValue(0);

  const animatedContainerStyle = useAnimatedStyle(() => ({
    borderWidth: interpolate(focusAnimation.value, [0, 1], [1, 2]),
    borderColor: interpolate(
      focusAnimation.value,
      [0, 1],
      [0xe5e7eb, 0xf97316] // gray-200 to orange-500
    ),
    transform: [
      {
        scale: interpolate(focusAnimation.value, [0, 1], [1, 1.02]),
      },
    ],
  }));

  const animatedSearchIconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: searchIconScale.value }],
  }));

  const animatedClearButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: clearButtonScale.value }],
    opacity: clearButtonScale.value,
  }));

  const handleFocus = () => {
    setIsFocused(true);
    focusAnimation.value = withSpring(1, { damping: 15 });
    searchIconScale.value = withSpring(1.1, { damping: 15 });
    onFocus?.();
  };

  const handleBlur = () => {
    setIsFocused(false);
    focusAnimation.value = withSpring(0, { damping: 15 });
    searchIconScale.value = withSpring(1, { damping: 15 });
    onBlur?.();
  };

  const handleChangeText = (text: string) => {
    setSearchQuery(text);
    onChangeText?.(text);
    
    if (text.length > 0) {
      clearButtonScale.value = withSpring(1, { damping: 15 });
    } else {
      clearButtonScale.value = withSpring(0, { damping: 15 });
    }
  };

  const handleClear = () => {
    setSearchQuery("");
    onChangeText?.("");
    clearButtonScale.value = withSpring(0, { damping: 15 });
  };

  const handleSearch = () => {
    searchIconScale.value = withSpring(0.8, { damping: 15 }, () => {
      searchIconScale.value = withSpring(1, { damping: 15 });
    });
    onSearch?.(searchQuery);
  };

  return (
    <Animated.View
      style={[
        animatedContainerStyle,
        {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#f9fafb', // gray-50
          borderRadius: 16,
          paddingHorizontal: 16,
          paddingVertical: 12,
          marginHorizontal: 20,
          marginVertical: 10,
        },
      ]}
    >
      <Animated.View style={animatedSearchIconStyle}>
        <TouchableOpacity onPress={handleSearch}>
          <Ionicons 
            name="search" 
            size={20} 
            color={isFocused ? "#f97316" : "#9ca3af"} 
          />
        </TouchableOpacity>
      </Animated.View>

      <TextInput
        value={searchQuery}
        onChangeText={handleChangeText}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        className="flex-1 ml-3 text-gray-700 text-base"
        returnKeyType="search"
        onSubmitEditing={handleSearch}
      />

      <Animated.View style={animatedClearButtonStyle}>
        <TouchableOpacity onPress={handleClear} className="p-1">
          <Ionicons name="close-circle" size={20} color="#9ca3af" />
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}
