import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import Animated, { 
  FadeInDown, 
  FadeInUp,
  SlideInRight,
  SlideOutRight,
  Layout,
  BounceIn,
} from "react-native-reanimated";

const cartItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    description: "Fresh tomatoes, mozzarella, basil",
    price: 18.99,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=300&fit=crop",
    restaurant: "Bella Italia",
  },
  {
    id: 2,
    name: "Caesar Salad",
    description: "Romaine lettuce, parmesan, croutons",
    price: 12.99,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
    restaurant: "Bella Italia",
  },
  {
    id: 3,
    name: "Spaghetti Carbonara",
    description: "Spaghetti, eggs, parmesan, pancetta",
    price: 16.99,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
    restaurant: "Bella Italia",
  },
];

export default function CartScreen() {
  const [items, setItems] = useState(cartItems);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const updateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity === 0) {
      setItems(items.filter(item => item.id !== itemId));
    } else {
      setItems(items.map(item => 
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const removeItem = (itemId: number) => {
    Alert.alert(
      "Remove Item",
      "Are you sure you want to remove this item from your cart?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Remove", 
          style: "destructive",
          onPress: () => setItems(items.filter(item => item.id !== itemId))
        },
      ]
    );
  };

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 2.99;
  const serviceFee = 1.99;
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const total = subtotal + deliveryFee + serviceFee - discount;

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === "save10") {
      setPromoApplied(true);
      Alert.alert("Success!", "10% discount applied!");
    } else {
      Alert.alert("Invalid Code", "Please enter a valid promo code.");
    }
  };

  if (items.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <View className="flex-row items-center justify-between px-6 py-4 bg-white">
          <TouchableOpacity 
            onPress={() => router.back()}
            className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
          >
            <Ionicons name="arrow-back" size={20} color="#374151" />
          </TouchableOpacity>
          <Text className="text-xl font-bold text-gray-900">Cart</Text>
          <View className="w-10" />
        </View>

        <View className="flex-1 items-center justify-center px-6">
          <Ionicons name="bag-outline" size={80} color="#d1d5db" />
          <Text className="text-xl font-bold text-gray-900 mt-6 mb-2">
            Your cart is empty
          </Text>
          <Text className="text-gray-600 text-center mb-8">
            Add some delicious items to your cart and they will appear here
          </Text>
          <TouchableOpacity 
            onPress={() => router.back()}
            className="bg-orange-500 px-8 py-4 rounded-2xl"
          >
            <Text className="text-white font-bold text-lg">Start Shopping</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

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
        <Text className="text-xl font-bold text-gray-900">Cart</Text>
        <TouchableOpacity onPress={() => setItems([])}>
          <Text className="text-red-500 font-medium">Clear All</Text>
        </TouchableOpacity>
      </Animated.View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Restaurant Info */}
        <Animated.View 
          entering={FadeInUp.delay(200)}
          className="mx-6 mt-4 mb-6"
        >
          <View className="bg-white rounded-3xl p-4 shadow-sm">
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-orange-100 rounded-2xl items-center justify-center mr-4">
                <Text className="text-2xl">🍕</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-bold text-gray-900">
                  Bella Italia
                </Text>
                <Text className="text-gray-600">Delivering in 25-30 min</Text>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="star" size={16} color="#fbbf24" />
                <Text className="text-gray-700 ml-1 font-medium">4.8</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Cart Items */}
        <View className="px-6 mb-6">
          <Animated.Text 
            entering={FadeInUp.delay(300)}
            className="text-lg font-bold text-gray-900 mb-4"
          >
            Your Order
          </Animated.Text>
          
          {items.map((item, index) => (
            <Animated.View
              key={item.id}
              entering={SlideInRight.delay(400 + index * 100)}
              exiting={SlideOutRight}
              layout={Layout.springify()}
              className="mb-4"
            >
              <View className="bg-white rounded-3xl p-4 shadow-sm">
                <View className="flex-row items-start">
                  <Image
                    source={{ uri: item.image }}
                    className="w-16 h-16 rounded-2xl mr-4"
                    resizeMode="cover"
                  />
                  
                  <View className="flex-1">
                    <View className="flex-row items-start justify-between mb-2">
                      <Text className="text-lg font-bold text-gray-900 flex-1" numberOfLines={1}>
                        {item.name}
                      </Text>
                      <TouchableOpacity 
                        onPress={() => removeItem(item.id)}
                        className="w-8 h-8 items-center justify-center"
                      >
                        <Ionicons name="trash-outline" size={18} color="#ef4444" />
                      </TouchableOpacity>
                    </View>
                    
                    <Text className="text-gray-600 text-sm mb-3" numberOfLines={1}>
                      {item.description}
                    </Text>
                    
                    <View className="flex-row items-center justify-between">
                      <Text className="text-xl font-bold text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </Text>
                      
                      <View className="flex-row items-center space-x-3">
                        <TouchableOpacity
                          onPress={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 bg-orange-100 rounded-full items-center justify-center"
                        >
                          <Ionicons name="remove" size={16} color="#f97316" />
                        </TouchableOpacity>
                        <Text className="text-lg font-bold text-gray-900 min-w-[20px] text-center">
                          {item.quantity}
                        </Text>
                        <TouchableOpacity
                          onPress={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 bg-orange-500 rounded-full items-center justify-center"
                        >
                          <Ionicons name="add" size={16} color="white" />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </Animated.View>
          ))}
        </View>

        {/* Promo Code */}
        <Animated.View 
          entering={FadeInUp.delay(600)}
          className="mx-6 mb-6"
        >
          <View className="bg-white rounded-3xl p-4 shadow-sm">
            <Text className="text-lg font-bold text-gray-900 mb-3">
              Promo Code
            </Text>
            <View className="flex-row items-center space-x-3">
              <View className="flex-1 bg-gray-100 rounded-2xl px-4 py-3">
                <Text className="text-gray-700">
                  {promoApplied ? "SAVE10 Applied!" : "Enter promo code"}
                </Text>
              </View>
              {!promoApplied && (
                <TouchableOpacity 
                  onPress={applyPromoCode}
                  className="bg-orange-500 px-6 py-3 rounded-2xl"
                >
                  <Text className="text-white font-medium">Apply</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </Animated.View>

        {/* Order Summary */}
        <Animated.View 
          entering={FadeInUp.delay(700)}
          className="mx-6 mb-6"
        >
          <View className="bg-white rounded-3xl p-4 shadow-sm">
            <Text className="text-lg font-bold text-gray-900 mb-4">
              Order Summary
            </Text>
            
            <View className="space-y-3">
              <View className="flex-row items-center justify-between">
                <Text className="text-gray-600">Subtotal</Text>
                <Text className="text-gray-900 font-medium">
                  ${subtotal.toFixed(2)}
                </Text>
              </View>
              
              <View className="flex-row items-center justify-between">
                <Text className="text-gray-600">Delivery Fee</Text>
                <Text className="text-gray-900 font-medium">
                  ${deliveryFee.toFixed(2)}
                </Text>
              </View>
              
              <View className="flex-row items-center justify-between">
                <Text className="text-gray-600">Service Fee</Text>
                <Text className="text-gray-900 font-medium">
                  ${serviceFee.toFixed(2)}
                </Text>
              </View>
              
              {promoApplied && (
                <View className="flex-row items-center justify-between">
                  <Text className="text-green-600">Discount (10%)</Text>
                  <Text className="text-green-600 font-medium">
                    -${discount.toFixed(2)}
                  </Text>
                </View>
              )}
              
              <View className="border-t border-gray-200 pt-3">
                <View className="flex-row items-center justify-between">
                  <Text className="text-lg font-bold text-gray-900">Total</Text>
                  <Text className="text-xl font-bold text-gray-900">
                    ${total.toFixed(2)}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Checkout Button */}
      <Animated.View 
        entering={BounceIn.delay(800)}
        className="px-6 py-4 bg-white border-t border-gray-100"
      >
        <TouchableOpacity 
          onPress={() => router.push('/checkout')}
          className="bg-orange-500 rounded-2xl p-4 flex-row items-center justify-center"
        >
          <Text className="text-white font-bold text-lg mr-2">
            Proceed to Checkout
          </Text>
          <Ionicons name="arrow-forward" size={20} color="white" />
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
}
