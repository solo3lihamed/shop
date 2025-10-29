import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { 
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  runOnJS,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  popular?: boolean;
  discount?: string;
}

interface FoodItemCardProps {
  item: FoodItem;
  onAddToCart: (item: FoodItem) => void;
  cartQuantity?: number;
  onUpdateQuantity?: (itemId: number, quantity: number) => void;
  variant?: 'default' | 'horizontal' | 'compact';
}

export default function FoodItemCard({
  item,
  onAddToCart,
  cartQuantity = 0,
  onUpdateQuantity,
  variant = 'default',
}: FoodItemCardProps) {
  const scale = useSharedValue(1);
  const addButtonScale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const addButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: addButtonScale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.95, { duration: 100 }),
      withSpring(1, { duration: 100 })
    );
  };

  const handleAddToCart = () => {
    addButtonScale.value = withSequence(
      withSpring(0.8, { duration: 100 }),
      withSpring(1.1, { duration: 100 }),
      withSpring(1, { duration: 100 })
    );
    runOnJS(onAddToCart)(item);
  };

  const handleQuantityChange = (change: number) => {
    const newQuantity = Math.max(0, cartQuantity + change);
    onUpdateQuantity?.(item.id, newQuantity);
  };

  if (variant === 'horizontal') {
    return (
      <Animated.View style={animatedStyle}>
        <TouchableOpacity
          onPress={handlePress}
          className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 mb-4"
        >
          <View className="flex-row">
            <View className="flex-1 p-4">
              {item.popular && (
                <View className="bg-orange-100 self-start px-2 py-1 rounded-full mb-2">
                  <Text className="text-orange-600 text-xs font-bold">
                    Popular
                  </Text>
                </View>
              )}
              
              <Text className="text-lg font-bold text-gray-900 mb-2">
                {item.name}
              </Text>
              <Text className="text-gray-600 text-sm mb-3 leading-5">
                {item.description}
              </Text>
              
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-xl font-bold text-gray-900 mb-1">
                    ${item.price}
                  </Text>
                  <View className="flex-row items-center">
                    <Ionicons name="star" size={12} color="#fbbf24" />
                    <Text className="text-gray-600 ml-1 text-xs">
                      {item.rating} ({item.reviews})
                    </Text>
                  </View>
                </View>
                
                {cartQuantity > 0 ? (
                  <View className="flex-row items-center space-x-3">
                    <TouchableOpacity
                      onPress={() => handleQuantityChange(-1)}
                      className="w-8 h-8 bg-orange-100 rounded-full items-center justify-center"
                    >
                      <Ionicons name="remove" size={16} color="#f97316" />
                    </TouchableOpacity>
                    <Text className="text-lg font-bold text-gray-900 min-w-[20px] text-center">
                      {cartQuantity}
                    </Text>
                    <TouchableOpacity
                      onPress={() => handleQuantityChange(1)}
                      className="w-8 h-8 bg-orange-500 rounded-full items-center justify-center"
                    >
                      <Ionicons name="add" size={16} color="white" />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <Animated.View style={addButtonStyle}>
                    <TouchableOpacity
                      onPress={handleAddToCart}
                      className="bg-orange-500 px-4 py-2 rounded-full"
                    >
                      <Text className="text-white font-medium">Add</Text>
                    </TouchableOpacity>
                  </Animated.View>
                )}
              </View>
            </View>
            
            <View className="relative">
              <Image
                source={{ uri: item.image }}
                className="w-24 h-24 m-4 rounded-2xl"
                resizeMode="cover"
              />
              {item.discount && (
                <View className="absolute top-2 right-2 bg-red-500 px-2 py-1 rounded-full">
                  <Text className="text-white text-xs font-bold">
                    {item.discount}
                  </Text>
                </View>
              )}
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
              source={{ uri: item.image }}
              className="w-full h-32"
              resizeMode="cover"
            />
            {item.discount && (
              <View className="absolute top-2 left-2 bg-red-500 px-2 py-1 rounded-full">
                <Text className="text-white text-xs font-bold">
                  {item.discount}
                </Text>
              </View>
            )}
            <TouchableOpacity className="absolute top-2 right-2 w-8 h-8 bg-white/80 rounded-full items-center justify-center">
              <Ionicons name="heart-outline" size={16} color="#374151" />
            </TouchableOpacity>
          </View>
          
          <View className="p-3">
            <Text className="text-sm font-bold text-gray-900 mb-1" numberOfLines={1}>
              {item.name}
            </Text>
            <Text className="text-gray-600 text-xs mb-2" numberOfLines={2}>
              {item.description}
            </Text>
            
            <View className="flex-row items-center justify-between">
              <Text className="text-lg font-bold text-gray-900">
                ${item.price}
              </Text>
              
              {cartQuantity > 0 ? (
                <View className="flex-row items-center space-x-2">
                  <TouchableOpacity
                    onPress={() => handleQuantityChange(-1)}
                    className="w-6 h-6 bg-orange-100 rounded-full items-center justify-center"
                  >
                    <Ionicons name="remove" size={12} color="#f97316" />
                  </TouchableOpacity>
                  <Text className="text-sm font-bold text-gray-900">
                    {cartQuantity}
                  </Text>
                  <TouchableOpacity
                    onPress={() => handleQuantityChange(1)}
                    className="w-6 h-6 bg-orange-500 rounded-full items-center justify-center"
                  >
                    <Ionicons name="add" size={12} color="white" />
                  </TouchableOpacity>
                </View>
              ) : (
                <Animated.View style={addButtonStyle}>
                  <TouchableOpacity
                    onPress={handleAddToCart}
                    className="w-8 h-8 bg-orange-500 rounded-full items-center justify-center"
                  >
                    <Ionicons name="add" size={16} color="white" />
                  </TouchableOpacity>
                </Animated.View>
              )}
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  // Default variant
  return (
    <Animated.View style={animatedStyle} className="w-48 mr-4">
      <TouchableOpacity
        onPress={handlePress}
        className="bg-white rounded-3xl overflow-hidden shadow-sm"
      >
        <View className="relative">
          <Image
            source={{ uri: item.image }}
            className="w-full h-40"
            resizeMode="cover"
          />
          {item.popular && (
            <View className="absolute top-3 left-3 bg-orange-500 px-2 py-1 rounded-full">
              <Text className="text-white text-xs font-bold">Popular</Text>
            </View>
          )}
          {item.discount && (
            <View className="absolute top-3 right-3 bg-red-500 px-2 py-1 rounded-full">
              <Text className="text-white text-xs font-bold">
                {item.discount}
              </Text>
            </View>
          )}
          <TouchableOpacity className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm">
            <Ionicons name="heart-outline" size={20} color="#374151" />
          </TouchableOpacity>
        </View>
        
        <View className="p-4">
          <Text className="text-lg font-bold text-gray-900 mb-2">
            {item.name}
          </Text>
          <Text className="text-gray-600 text-sm mb-3" numberOfLines={2}>
            {item.description}
          </Text>
          
          <View className="flex-row items-center mb-3">
            <Ionicons name="star" size={14} color="#fbbf24" />
            <Text className="text-gray-700 ml-1 text-sm font-medium">
              {item.rating}
            </Text>
            <Text className="text-gray-500 ml-1 text-sm">
              ({item.reviews})
            </Text>
          </View>
          
          <View className="flex-row items-center justify-between">
            <Text className="text-xl font-bold text-gray-900">
              ${item.price}
            </Text>
            
            {cartQuantity > 0 ? (
              <View className="flex-row items-center space-x-2">
                <TouchableOpacity
                  onPress={() => handleQuantityChange(-1)}
                  className="w-8 h-8 bg-orange-100 rounded-full items-center justify-center"
                >
                  <Ionicons name="remove" size={16} color="#f97316" />
                </TouchableOpacity>
                <Text className="text-lg font-bold text-gray-900">
                  {cartQuantity}
                </Text>
                <TouchableOpacity
                  onPress={() => handleQuantityChange(1)}
                  className="w-8 h-8 bg-orange-500 rounded-full items-center justify-center"
                >
                  <Ionicons name="add" size={16} color="white" />
                </TouchableOpacity>
              </View>
            ) : (
              <Animated.View style={addButtonStyle}>
                <TouchableOpacity
                  onPress={handleAddToCart}
                  className="bg-orange-500 px-4 py-2 rounded-full"
                >
                  <Text className="text-white font-medium">Add</Text>
                </TouchableOpacity>
              </Animated.View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}
