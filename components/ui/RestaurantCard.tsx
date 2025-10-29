import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import Animated, { 
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: string;
  image: string;
  discount?: string;
  distance?: string;
  promoted?: boolean;
}

interface RestaurantCardProps {
  restaurant: Restaurant;
  variant?: 'default' | 'horizontal' | 'compact';
  onPress?: (restaurant: Restaurant) => void;
}

export default function RestaurantCard({
  restaurant,
  variant = 'default',
  onPress,
}: RestaurantCardProps) {
  const scale = useSharedValue(1);
  const heartScale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.95, { duration: 100 }),
      withSpring(1, { duration: 100 })
    );
    
    if (onPress) {
      onPress(restaurant);
    } else {
      router.push(`/restaurant/${restaurant.id}`);
    }
  };

  const handleHeartPress = () => {
    heartScale.value = withSequence(
      withSpring(0.8, { duration: 100 }),
      withSpring(1.2, { duration: 100 }),
      withSpring(1, { duration: 100 })
    );
  };

  if (variant === 'horizontal') {
    return (
      <Animated.View style={animatedStyle} className="mb-4">
        <TouchableOpacity
          onPress={handlePress}
          className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100"
        >
          <View className="flex-row">
            <View className="relative">
              <Image
                source={{ uri: restaurant.image }}
                className="w-24 h-24 m-4 rounded-2xl"
                resizeMode="cover"
              />
              {restaurant.discount && (
                <View className="absolute top-2 left-2 bg-red-500 px-2 py-1 rounded-full">
                  <Text className="text-white text-xs font-bold">
                    {restaurant.discount}
                  </Text>
                </View>
              )}
            </View>
            
            <View className="flex-1 p-4 justify-center">
              <View className="flex-row items-center justify-between mb-2">
                <Text className="text-lg font-bold text-gray-900 flex-1" numberOfLines={1}>
                  {restaurant.name}
                </Text>
                <Animated.View style={heartStyle}>
                  <TouchableOpacity
                    onPress={handleHeartPress}
                    className="w-8 h-8 items-center justify-center"
                  >
                    <Ionicons name="heart-outline" size={18} color="#374151" />
                  </TouchableOpacity>
                </Animated.View>
              </View>
              
              <Text className="text-gray-600 text-sm mb-3">
                {restaurant.cuisine}
              </Text>
              
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Ionicons name="star" size={14} color="#fbbf24" />
                  <Text className="text-gray-700 ml-1 text-sm font-medium">
                    {restaurant.rating}
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <Ionicons name="time-outline" size={14} color="#9ca3af" />
                  <Text className="text-gray-600 ml-1 text-sm">
                    {restaurant.deliveryTime}
                  </Text>
                </View>
                {restaurant.distance && (
                  <View className="flex-row items-center">
                    <Ionicons name="location-outline" size={14} color="#9ca3af" />
                    <Text className="text-gray-600 ml-1 text-sm">
                      {restaurant.distance}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  if (variant === 'compact') {
    return (
      <Animated.View style={animatedStyle} className="w-40 mr-4">
        <TouchableOpacity
          onPress={handlePress}
          className="bg-white rounded-3xl overflow-hidden shadow-sm"
        >
          <View className="relative">
            <Image
              source={{ uri: restaurant.image }}
              className="w-full h-32"
              resizeMode="cover"
            />
            {restaurant.promoted && (
              <View className="absolute top-2 left-2 bg-orange-500 px-2 py-1 rounded-full">
                <Text className="text-white text-xs font-bold">Promoted</Text>
              </View>
            )}
            {restaurant.discount && (
              <View className="absolute top-2 right-2 bg-red-500 px-2 py-1 rounded-full">
                <Text className="text-white text-xs font-bold">
                  {restaurant.discount}
                </Text>
              </View>
            )}
          </View>
          
          <View className="p-3">
            <Text className="text-sm font-bold text-gray-900 mb-1" numberOfLines={1}>
              {restaurant.name}
            </Text>
            <Text className="text-gray-600 text-xs mb-2" numberOfLines={1}>
              {restaurant.cuisine}
            </Text>
            
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Ionicons name="star" size={12} color="#fbbf24" />
                <Text className="text-gray-700 ml-1 text-xs">
                  {restaurant.rating}
                </Text>
              </View>
              <Text className="text-gray-600 text-xs">
                {restaurant.deliveryTime}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  // Default variant
  return (
    <Animated.View style={animatedStyle} className="mb-4">
      <TouchableOpacity
        onPress={handlePress}
        className="bg-white rounded-3xl overflow-hidden shadow-sm"
      >
        <View className="relative">
          <Image
            source={{ uri: restaurant.image }}
            className="w-full h-48"
            resizeMode="cover"
          />
          {restaurant.discount && (
            <View className="absolute top-4 left-4 bg-red-500 px-3 py-1 rounded-full">
              <Text className="text-white text-xs font-bold">
                {restaurant.discount}
              </Text>
            </View>
          )}
          {restaurant.promoted && (
            <View className="absolute top-4 left-4 bg-orange-500 px-3 py-1 rounded-full">
              <Text className="text-white text-xs font-bold">Promoted</Text>
            </View>
          )}
          <Animated.View style={heartStyle}>
            <TouchableOpacity
              onPress={handleHeartPress}
              className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm"
            >
              <Ionicons name="heart-outline" size={20} color="#374151" />
            </TouchableOpacity>
          </Animated.View>
        </View>
        
        <View className="p-4">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-lg font-bold text-gray-900 flex-1" numberOfLines={1}>
              {restaurant.name}
            </Text>
            <View className="flex-row items-center">
              <Ionicons name="star" size={16} color="#fbbf24" />
              <Text className="text-gray-700 ml-1 font-medium">
                {restaurant.rating}
              </Text>
            </View>
          </View>
          
          <Text className="text-gray-600 mb-3">{restaurant.cuisine}</Text>
          
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Ionicons name="time-outline" size={16} color="#9ca3af" />
              <Text className="text-gray-600 ml-1 text-sm">
                {restaurant.deliveryTime}
              </Text>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="bicycle-outline" size={16} color="#9ca3af" />
              <Text className="text-gray-600 ml-1 text-sm">
                {restaurant.deliveryFee}
              </Text>
            </View>
            {restaurant.distance && (
              <View className="flex-row items-center">
                <Ionicons name="location-outline" size={16} color="#9ca3af" />
                <Text className="text-gray-600 ml-1 text-sm">
                  {restaurant.distance}
                </Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}
