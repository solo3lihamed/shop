import React from "react";
import { View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from "react-native-reanimated";

interface LoadingSpinnerProps {
  size?: number;
  color?: string;
  variant?: 'spinner' | 'dots' | 'pulse' | 'bounce';
}

export default function LoadingSpinner({
  size = 40,
  color = "#f97316",
  variant = 'spinner',
}: LoadingSpinnerProps) {
  const rotation = useSharedValue(0);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  React.useEffect(() => {
    if (variant === 'spinner') {
      rotation.value = withRepeat(
        withTiming(360, {
          duration: 1000,
          easing: Easing.linear,
        }),
        -1
      );
    } else if (variant === 'pulse') {
      scale.value = withRepeat(
        withSequence(
          withTiming(1.2, { duration: 600 }),
          withTiming(1, { duration: 600 })
        ),
        -1,
        true
      );
    } else if (variant === 'bounce') {
      scale.value = withRepeat(
        withSequence(
          withTiming(0.8, { duration: 300 }),
          withTiming(1.2, { duration: 300 }),
          withTiming(1, { duration: 300 })
        ),
        -1,
        true
      );
    }
  }, [variant]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${rotation.value}deg` },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  if (variant === 'dots') {
    const dot1Scale = useSharedValue(1);
    const dot2Scale = useSharedValue(1);
    const dot3Scale = useSharedValue(1);

    React.useEffect(() => {
      const animateDot = (dotScale: Animated.SharedValue<number>, delay: number) => {
        dotScale.value = withRepeat(
          withSequence(
            withTiming(1, { duration: delay }),
            withTiming(1.5, { duration: 200 }),
            withTiming(1, { duration: 200 }),
            withTiming(1, { duration: 600 - delay })
          ),
          -1
        );
      };

      animateDot(dot1Scale, 0);
      animateDot(dot2Scale, 200);
      animateDot(dot3Scale, 400);
    }, []);

    const dot1Style = useAnimatedStyle(() => ({
      transform: [{ scale: dot1Scale.value }],
    }));

    const dot2Style = useAnimatedStyle(() => ({
      transform: [{ scale: dot2Scale.value }],
    }));

    const dot3Style = useAnimatedStyle(() => ({
      transform: [{ scale: dot3Scale.value }],
    }));

    return (
      <View className="flex-row items-center space-x-2">
        <Animated.View
          style={[
            dot1Style,
            {
              width: size / 4,
              height: size / 4,
              borderRadius: size / 8,
              backgroundColor: color,
            },
          ]}
        />
        <Animated.View
          style={[
            dot2Style,
            {
              width: size / 4,
              height: size / 4,
              borderRadius: size / 8,
              backgroundColor: color,
            },
          ]}
        />
        <Animated.View
          style={[
            dot3Style,
            {
              width: size / 4,
              height: size / 4,
              borderRadius: size / 8,
              backgroundColor: color,
            },
          ]}
        />
      </View>
    );
  }

  return (
    <Animated.View
      style={[
        animatedStyle,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: size / 10,
          borderColor: `${color}40`,
          borderTopColor: color,
        },
      ]}
    />
  );
}
