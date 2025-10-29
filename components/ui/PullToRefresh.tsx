import React from "react";
import { View, ScrollView, RefreshControl } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  interpolate,
  runOnJS,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import LoadingSpinner from "./LoadingSpinner";

interface PullToRefreshProps {
  children: React.ReactNode;
  onRefresh: () => Promise<void>;
  refreshing?: boolean;
  colors?: string[];
  tintColor?: string;
}

export default function PullToRefresh({
  children,
  onRefresh,
  refreshing = false,
  colors = ["#f97316"],
  tintColor = "#f97316",
}: PullToRefreshProps) {
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const pullDistance = useSharedValue(0);
  const iconRotation = useSharedValue(0);
  const iconScale = useSharedValue(1);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    
    // Animate the refresh icon
    iconRotation.value = withSequence(
      withTiming(360, { duration: 600 }),
      withTiming(720, { duration: 600 })
    );
    
    iconScale.value = withSequence(
      withSpring(1.2, { damping: 8 }),
      withSpring(1, { damping: 8 })
    );

    try {
      await onRefresh();
    } finally {
      setIsRefreshing(false);
      iconRotation.value = withTiming(0, { duration: 300 });
    }
  };

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${iconRotation.value}deg` },
      { scale: iconScale.value },
    ],
  }));

  const CustomRefreshControl = () => (
    <View className="items-center justify-center py-4">
      {isRefreshing ? (
        <LoadingSpinner size={24} color={tintColor} variant="spinner" />
      ) : (
        <Animated.View style={animatedIconStyle}>
          <Ionicons name="refresh" size={24} color={tintColor} />
        </Animated.View>
      )}
    </View>
  );

  return (
    <ScrollView
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing || refreshing}
          onRefresh={handleRefresh}
          colors={colors}
          tintColor={tintColor}
          progressBackgroundColor="#ffffff"
        />
      }
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}
