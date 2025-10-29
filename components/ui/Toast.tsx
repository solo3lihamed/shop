import React, { useEffect } from "react";
import { View, Text, TouchableOpacity, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
  runOnJS,
  interpolate,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

export interface ToastProps {
  visible: boolean;
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  onHide?: () => void;
  position?: 'top' | 'bottom';
}

const toastConfig = {
  success: {
    backgroundColor: '#10b981',
    icon: 'checkmark-circle' as keyof typeof Ionicons.glyphMap,
    textColor: '#ffffff',
  },
  error: {
    backgroundColor: '#ef4444',
    icon: 'close-circle' as keyof typeof Ionicons.glyphMap,
    textColor: '#ffffff',
  },
  warning: {
    backgroundColor: '#f59e0b',
    icon: 'warning' as keyof typeof Ionicons.glyphMap,
    textColor: '#ffffff',
  },
  info: {
    backgroundColor: '#3b82f6',
    icon: 'information-circle' as keyof typeof Ionicons.glyphMap,
    textColor: '#ffffff',
  },
};

export default function Toast({
  visible,
  message,
  type = 'info',
  duration = 3000,
  onHide,
  position = 'top',
}: ToastProps) {
  const translateY = useSharedValue(position === 'top' ? -100 : 100);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);

  const config = toastConfig[type];

  useEffect(() => {
    if (visible) {
      // Show animation
      translateY.value = withSpring(0, { damping: 15 });
      opacity.value = withTiming(1, { duration: 300 });
      scale.value = withSpring(1, { damping: 15 });

      // Auto hide
      if (duration > 0) {
        const timer = setTimeout(() => {
          hideToast();
        }, duration);

        return () => clearTimeout(timer);
      }
    } else {
      hideToast();
    }
  }, [visible]);

  const hideToast = () => {
    translateY.value = withSpring(position === 'top' ? -100 : 100, { damping: 15 });
    opacity.value = withTiming(0, { duration: 300 });
    scale.value = withSpring(0.8, { damping: 15 });
    
    setTimeout(() => {
      runOnJS(onHide)?.();
    }, 300);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        animatedStyle,
        {
          position: 'absolute',
          top: position === 'top' ? 60 : undefined,
          bottom: position === 'bottom' ? 60 : undefined,
          left: 20,
          right: 20,
          zIndex: 9999,
          backgroundColor: config.backgroundColor,
          borderRadius: 16,
          padding: 16,
          flexDirection: 'row',
          alignItems: 'center',
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 4,
          },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 8,
        },
      ]}
    >
      <Ionicons 
        name={config.icon} 
        size={24} 
        color={config.textColor} 
      />
      
      <Text 
        className="flex-1 ml-3 font-medium"
        style={{ color: config.textColor }}
        numberOfLines={2}
      >
        {message}
      </Text>
      
      <TouchableOpacity onPress={hideToast} className="ml-2">
        <Ionicons 
          name="close" 
          size={20} 
          color={config.textColor} 
        />
      </TouchableOpacity>
    </Animated.View>
  );
}

// Toast Manager Hook
export function useToast() {
  const [toasts, setToasts] = React.useState<(ToastProps & { id: string })[]>([]);

  const showToast = (props: Omit<ToastProps, 'visible' | 'onHide'>) => {
    const id = Date.now().toString();
    const newToast = {
      ...props,
      id,
      visible: true,
      onHide: () => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
      },
    };
    
    setToasts(prev => [...prev, newToast]);
  };

  const hideToast = (id: string) => {
    setToasts(prev => 
      prev.map(toast => 
        toast.id === id ? { ...toast, visible: false } : toast
      )
    );
  };

  const hideAllToasts = () => {
    setToasts(prev => 
      prev.map(toast => ({ ...toast, visible: false }))
    );
  };

  const ToastContainer = () => (
    <>
      {toasts.map(toast => (
        <Toast key={toast.id} {...toast} />
      ))}
    </>
  );

  return {
    showToast,
    hideToast,
    hideAllToasts,
    ToastContainer,
  };
}
