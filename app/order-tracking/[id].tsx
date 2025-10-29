import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import Animated, { 
  FadeInDown, 
  FadeInUp,
  SlideInRight,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
} from "react-native-reanimated";

const orderSteps = [
  {
    id: 1,
    title: "Order Confirmed",
    description: "Your order has been confirmed",
    time: "2:30 PM",
    completed: true,
    icon: "checkmark-circle",
  },
  {
    id: 2,
    title: "Preparing",
    description: "Restaurant is preparing your food",
    time: "2:35 PM",
    completed: true,
    icon: "restaurant",
  },
  {
    id: 3,
    title: "On the way",
    description: "Driver is on the way to deliver",
    time: "3:00 PM",
    completed: true,
    icon: "bicycle",
  },
  {
    id: 4,
    title: "Delivered",
    description: "Order delivered successfully",
    time: "3:15 PM",
    completed: false,
    icon: "home",
  },
];

const orderItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    quantity: 2,
    price: 18.99,
  },
  {
    id: 2,
    name: "Caesar Salad",
    quantity: 1,
    price: 12.99,
  },
  {
    id: 3,
    name: "Spaghetti Carbonara",
    quantity: 1,
    price: 16.99,
  },
];

export default function OrderTrackingScreen() {
  const { id } = useLocalSearchParams();
  const [currentStep, setCurrentStep] = useState(3);
  const [estimatedTime, setEstimatedTime] = useState("15 min");
  
  const pulseAnimation = useSharedValue(1);
  const progressAnimation = useSharedValue(0);

  useEffect(() => {
    // Animate progress bar
    progressAnimation.value = withTiming((currentStep / orderSteps.length) * 100, {
      duration: 1000,
    });

    // Pulse animation for active step
    pulseAnimation.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 800 }),
        withTiming(1, { duration: 800 })
      ),
      -1,
      true
    );
  }, [currentStep]);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progressAnimation.value}%`,
  }));

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseAnimation.value }],
  }));

  const callDriver = () => {
    Linking.openURL("tel:+1234567890");
  };

  const messageDriver = () => {
    // In a real app, this would open a chat interface
    alert("Chat feature coming soon!");
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <Animated.View 
        entering={FadeInDown.delay(100)}
        className="flex-row items-center justify-between px-6 py-4 bg-white"
      >
        <TouchableOpacity 
          onPress={() => router.back()}
          className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
        >
          <Ionicons name="arrow-back" size={20} color="#374151" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-gray-900">Track Order</Text>
        <TouchableOpacity>
          <Ionicons name="help-circle-outline" size={24} color="#374151" />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Order Status Card */}
        <Animated.View 
          entering={FadeInUp.delay(200)}
          className="mx-6 mt-4 mb-6"
        >
          <View className="bg-white rounded-3xl p-6 shadow-sm">
            <View className="items-center mb-6">
              <Animated.View style={pulseStyle}>
                <View className="w-20 h-20 bg-orange-100 rounded-full items-center justify-center mb-4">
                  <Ionicons name="bicycle" size={32} color="#f97316" />
                </View>
              </Animated.View>
              <Text className="text-2xl font-bold text-gray-900 mb-2">
                On the way
              </Text>
              <Text className="text-gray-600 text-center">
                Your order is being delivered
              </Text>
            </View>

            {/* Progress Bar */}
            <View className="mb-6">
              <View className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <Animated.View 
                  style={[progressStyle]}
                  className="bg-orange-500 h-2 rounded-full"
                />
              </View>
              <Text className="text-center text-gray-600 text-sm">
                Estimated delivery: {estimatedTime}
              </Text>
            </View>

            {/* Driver Info */}
            <View className="bg-gray-50 rounded-2xl p-4">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center flex-1">
                  <Image
                    source={{
                      uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
                    }}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <View className="flex-1">
                    <Text className="text-lg font-bold text-gray-900">
                      John Smith
                    </Text>
                    <View className="flex-row items-center">
                      <Ionicons name="star" size={14} color="#fbbf24" />
                      <Text className="text-gray-600 ml-1 text-sm">
                        4.9 • Honda Civic
                      </Text>
                    </View>
                  </View>
                </View>
                
                <View className="flex-row space-x-2">
                  <TouchableOpacity 
                    onPress={messageDriver}
                    className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm"
                  >
                    <Ionicons name="chatbubble-outline" size={18} color="#374151" />
                  </TouchableOpacity>
                  <TouchableOpacity 
                    onPress={callDriver}
                    className="w-10 h-10 bg-orange-500 rounded-full items-center justify-center"
                  >
                    <Ionicons name="call" size={18} color="white" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Order Timeline */}
        <Animated.View 
          entering={FadeInUp.delay(400)}
          className="mx-6 mb-6"
        >
          <Text className="text-lg font-bold text-gray-900 mb-4">
            Order Timeline
          </Text>
          
          <View className="bg-white rounded-3xl p-4 shadow-sm">
            {orderSteps.map((step, index) => (
              <Animated.View
                key={step.id}
                entering={SlideInRight.delay(500 + index * 100)}
                className={`flex-row items-start ${
                  index !== orderSteps.length - 1 ? "mb-6" : ""
                }`}
              >
                <View className="items-center mr-4">
                  <View className={`w-10 h-10 rounded-full items-center justify-center ${
                    step.completed 
                      ? "bg-green-500" 
                      : step.id === currentStep 
                        ? "bg-orange-500" 
                        : "bg-gray-200"
                  }`}>
                    <Ionicons 
                      name={step.icon as any} 
                      size={20} 
                      color={step.completed || step.id === currentStep ? "white" : "#9ca3af"} 
                    />
                  </View>
                  {index !== orderSteps.length - 1 && (
                    <View className={`w-0.5 h-8 mt-2 ${
                      step.completed ? "bg-green-500" : "bg-gray-200"
                    }`} />
                  )}
                </View>
                
                <View className="flex-1">
                  <View className="flex-row items-center justify-between mb-1">
                    <Text className={`text-lg font-bold ${
                      step.completed || step.id === currentStep 
                        ? "text-gray-900" 
                        : "text-gray-400"
                    }`}>
                      {step.title}
                    </Text>
                    <Text className={`text-sm ${
                      step.completed || step.id === currentStep 
                        ? "text-gray-600" 
                        : "text-gray-400"
                    }`}>
                      {step.time}
                    </Text>
                  </View>
                  <Text className={`text-sm ${
                    step.completed || step.id === currentStep 
                      ? "text-gray-600" 
                      : "text-gray-400"
                  }`}>
                    {step.description}
                  </Text>
                </View>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {/* Order Details */}
        <Animated.View 
          entering={FadeInUp.delay(600)}
          className="mx-6 mb-6"
        >
          <Text className="text-lg font-bold text-gray-900 mb-4">
            Order Details
          </Text>
          
          <View className="bg-white rounded-3xl p-4 shadow-sm">
            <View className="flex-row items-center mb-4">
              <View className="w-12 h-12 bg-orange-100 rounded-2xl items-center justify-center mr-4">
                <Text className="text-2xl">🍕</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-bold text-gray-900">
                  Bella Italia
                </Text>
                <Text className="text-gray-600">Order #{id}</Text>
              </View>
            </View>
            
            <View className="border-t border-gray-100 pt-4">
              {orderItems.map((item, index) => (
                <View 
                  key={item.id}
                  className={`flex-row items-center justify-between ${
                    index !== orderItems.length - 1 ? "mb-3" : ""
                  }`}
                >
                  <Text className="text-gray-900 flex-1">
                    {item.quantity}x {item.name}
                  </Text>
                  <Text className="text-gray-900 font-medium">
                    ${(item.price * item.quantity).toFixed(2)}
                  </Text>
                </View>
              ))}
              
              <View className="border-t border-gray-100 pt-3 mt-3">
                <View className="flex-row items-center justify-between">
                  <Text className="text-lg font-bold text-gray-900">Total</Text>
                  <Text className="text-xl font-bold text-gray-900">$67.96</Text>
                </View>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Delivery Address */}
        <Animated.View 
          entering={FadeInUp.delay(700)}
          className="mx-6 mb-8"
        >
          <Text className="text-lg font-bold text-gray-900 mb-4">
            Delivery Address
          </Text>
          
          <View className="bg-white rounded-3xl p-4 shadow-sm">
            <View className="flex-row items-start">
              <View className="w-10 h-10 bg-blue-100 rounded-full items-center justify-center mr-4">
                <Ionicons name="location" size={20} color="#3b82f6" />
              </View>
              <View className="flex-1">
                <Text className="text-lg font-bold text-gray-900 mb-1">Home</Text>
                <Text className="text-gray-600">
                  123 Main St, New York, NY 10001
                </Text>
              </View>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
