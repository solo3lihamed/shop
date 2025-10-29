import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  interpolate,
  runOnJS,
} from "react-native-reanimated";

interface FloatingActionButtonProps {
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  text?: string;
  backgroundColor?: string;
  size?: number;
  position?: 'bottom-right' | 'bottom-left' | 'bottom-center';
  badge?: number;
}

export default function FloatingActionButton({
  onPress,
  icon = "add",
  text,
  backgroundColor = "#f97316",
  size = 56,
  position = 'bottom-right',
  badge,
}: FloatingActionButtonProps) {
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const badgeScale = useSharedValue(badge ? 1 : 0);

  React.useEffect(() => {
    if (badge) {
      badgeScale.value = withSequence(
        withSpring(1.3, { damping: 8 }),
        withSpring(1, { damping: 8 })
      );
    } else {
      badgeScale.value = withTiming(0, { duration: 200 });
    }
  }, [badge]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotation.value}deg` },
    ],
  }));

  const badgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: badgeScale.value }],
    opacity: interpolate(badgeScale.value, [0, 1], [0, 1]),
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.9, { damping: 15 }),
      withSpring(1, { damping: 15 })
    );
    
    if (icon === "add") {
      rotation.value = withSequence(
        withTiming(45, { duration: 150 }),
        withTiming(0, { duration: 150 })
      );
    }
    
    runOnJS(onPress)();
  };

  const getPositionStyle = () => {
    const baseStyle = {
      position: 'absolute' as const,
      bottom: 20,
      zIndex: 1000,
    };

    switch (position) {
      case 'bottom-right':
        return { ...baseStyle, right: 20 };
      case 'bottom-left':
        return { ...baseStyle, left: 20 };
      case 'bottom-center':
        return { ...baseStyle, alignSelf: 'center' as const };
      default:
        return { ...baseStyle, right: 20 };
    }
  };

  return (
    <Animated.View style={[getPositionStyle(), animatedStyle]}>
      <TouchableOpacity
        onPress={handlePress}
        className="shadow-lg"
        style={{
          width: text ? undefined : size,
          height: size,
          backgroundColor,
          borderRadius: text ? size / 2 : size / 2,
          paddingHorizontal: text ? 20 : 0,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: text ? 'row' : 'column',
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 4,
          },
          shadowOpacity: 0.3,
          shadowRadius: 8,
        }}
      >
        <Ionicons name={icon} size={24} color="white" />
        {text && (
          <Text className="text-white font-bold text-lg ml-2">{text}</Text>
        )}
      </TouchableOpacity>

      {/* Badge */}
      {badge && badge > 0 && (
        <Animated.View
          style={[
            badgeStyle,
            {
              position: 'absolute',
              top: -8,
              right: text ? -8 : -8,
              backgroundColor: '#ef4444',
              borderRadius: 12,
              minWidth: 24,
              height: 24,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 2,
              borderColor: 'white',
            },
          ]}
        >
          <Text className="text-white text-xs font-bold">
            {badge > 99 ? '99+' : badge.toString()}
          </Text>
        </Animated.View>
      )}
    </Animated.View>
  );
}
