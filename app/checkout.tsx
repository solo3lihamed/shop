import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import Animated, { 
  FadeInDown, 
  FadeInUp,
  SlideInRight,
  BounceIn,
} from "react-native-reanimated";

const paymentMethods = [
  { id: 1, name: "Credit Card", icon: "card-outline", selected: true },
  { id: 2, name: "PayPal", icon: "logo-paypal", selected: false },
  { id: 3, name: "Apple Pay", icon: "logo-apple", selected: false },
  { id: 4, name: "Google Pay", icon: "logo-google", selected: false },
];

const addresses = [
  {
    id: 1,
    type: "Home",
    address: "123 Main St, New York, NY 10001",
    selected: true,
  },
  {
    id: 2,
    type: "Work",
    address: "456 Business Ave, New York, NY 10002",
    selected: false,
  },
];

export default function CheckoutScreen() {
  const [selectedPayment, setSelectedPayment] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState(1);
  const [deliveryInstructions, setDeliveryInstructions] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const orderTotal = 67.96;

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    // Simulate order processing
    setTimeout(() => {
      setIsProcessing(false);
      Alert.alert(
        "Order Placed!",
        "Your order has been placed successfully. You will receive a confirmation shortly.",
        [
          {
            text: "Track Order",
            onPress: () => router.push("/order-tracking/12345"),
          },
        ]
      );
    }, 2000);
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
        <Text className="text-xl font-bold text-gray-900">Checkout</Text>
        <View className="w-10" />
      </Animated.View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Delivery Address */}
        <Animated.View 
          entering={FadeInUp.delay(200)}
          className="mx-6 mt-4 mb-6"
        >
          <Text className="text-lg font-bold text-gray-900 mb-4">
            Delivery Address
          </Text>
          
          {addresses.map((address, index) => (
            <Animated.View
              key={address.id}
              entering={SlideInRight.delay(300 + index * 100)}
              className="mb-3"
            >
              <TouchableOpacity
                onPress={() => setSelectedAddress(address.id)}
                className={`bg-white rounded-3xl p-4 border-2 ${
                  selectedAddress === address.id
                    ? "border-orange-500"
                    : "border-transparent"
                } shadow-sm`}
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <View className="flex-row items-center mb-2">
                      <Ionicons 
                        name={address.type === "Home" ? "home" : "business"} 
                        size={20} 
                        color="#f97316" 
                      />
                      <Text className="text-lg font-bold text-gray-900 ml-2">
                        {address.type}
                      </Text>
                    </View>
                    <Text className="text-gray-600">{address.address}</Text>
                  </View>
                  <View className={`w-6 h-6 rounded-full border-2 ${
                    selectedAddress === address.id
                      ? "border-orange-500 bg-orange-500"
                      : "border-gray-300"
                  } items-center justify-center`}>
                    {selectedAddress === address.id && (
                      <Ionicons name="checkmark" size={14} color="white" />
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            </Animated.View>
          ))}
          
          <TouchableOpacity className="bg-orange-50 border-2 border-dashed border-orange-200 rounded-3xl p-4 items-center">
            <Ionicons name="add" size={24} color="#f97316" />
            <Text className="text-orange-600 font-medium mt-2">
              Add New Address
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Payment Method */}
        <Animated.View 
          entering={FadeInUp.delay(400)}
          className="mx-6 mb-6"
        >
          <Text className="text-lg font-bold text-gray-900 mb-4">
            Payment Method
          </Text>
          
          {paymentMethods.map((method, index) => (
            <Animated.View
              key={method.id}
              entering={SlideInRight.delay(500 + index * 100)}
              className="mb-3"
            >
              <TouchableOpacity
                onPress={() => setSelectedPayment(method.id)}
                className={`bg-white rounded-3xl p-4 border-2 ${
                  selectedPayment === method.id
                    ? "border-orange-500"
                    : "border-transparent"
                } shadow-sm`}
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center">
                    <View className="w-12 h-12 bg-gray-100 rounded-2xl items-center justify-center mr-4">
                      <Ionicons name={method.icon as any} size={24} color="#374151" />
                    </View>
                    <Text className="text-lg font-medium text-gray-900">
                      {method.name}
                    </Text>
                  </View>
                  <View className={`w-6 h-6 rounded-full border-2 ${
                    selectedPayment === method.id
                      ? "border-orange-500 bg-orange-500"
                      : "border-gray-300"
                  } items-center justify-center`}>
                    {selectedPayment === method.id && (
                      <Ionicons name="checkmark" size={14} color="white" />
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </Animated.View>

        {/* Delivery Instructions */}
        <Animated.View 
          entering={FadeInUp.delay(600)}
          className="mx-6 mb-6"
        >
          <Text className="text-lg font-bold text-gray-900 mb-4">
            Delivery Instructions
          </Text>
          
          <View className="bg-white rounded-3xl p-4 shadow-sm">
            <TextInput
              placeholder="Add delivery instructions (optional)"
              placeholderTextColor="#9ca3af"
              value={deliveryInstructions}
              onChangeText={setDeliveryInstructions}
              multiline
              numberOfLines={3}
              className="text-gray-700 text-base"
              textAlignVertical="top"
            />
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
                <Text className="text-gray-900 font-medium">$50.97</Text>
              </View>
              
              <View className="flex-row items-center justify-between">
                <Text className="text-gray-600">Delivery Fee</Text>
                <Text className="text-gray-900 font-medium">$2.99</Text>
              </View>
              
              <View className="flex-row items-center justify-between">
                <Text className="text-gray-600">Service Fee</Text>
                <Text className="text-gray-900 font-medium">$1.99</Text>
              </View>
              
              <View className="flex-row items-center justify-between">
                <Text className="text-gray-600">Tax</Text>
                <Text className="text-gray-900 font-medium">$4.08</Text>
              </View>
              
              <View className="flex-row items-center justify-between">
                <Text className="text-green-600">Discount (10%)</Text>
                <Text className="text-green-600 font-medium">-$5.10</Text>
              </View>
              
              <View className="border-t border-gray-200 pt-3">
                <View className="flex-row items-center justify-between">
                  <Text className="text-xl font-bold text-gray-900">Total</Text>
                  <Text className="text-2xl font-bold text-gray-900">
                    ${orderTotal.toFixed(2)}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Estimated Delivery Time */}
        <Animated.View 
          entering={FadeInUp.delay(800)}
          className="mx-6 mb-8"
        >
          <View className="bg-green-50 border border-green-200 rounded-3xl p-4">
            <View className="flex-row items-center">
              <View className="w-10 h-10 bg-green-500 rounded-full items-center justify-center mr-3">
                <Ionicons name="time" size={20} color="white" />
              </View>
              <View>
                <Text className="text-green-700 font-bold text-lg">
                  Estimated Delivery
                </Text>
                <Text className="text-green-600">25-30 minutes</Text>
              </View>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Place Order Button */}
      <Animated.View 
        entering={BounceIn.delay(900)}
        className="px-6 py-4 bg-white border-t border-gray-100"
      >
        <TouchableOpacity 
          onPress={handlePlaceOrder}
          disabled={isProcessing}
          className={`rounded-2xl p-4 flex-row items-center justify-center ${
            isProcessing ? "bg-gray-400" : "bg-orange-500"
          }`}
        >
          {isProcessing ? (
            <>
              <Ionicons name="hourglass" size={20} color="white" />
              <Text className="text-white font-bold text-lg ml-2">
                Processing...
              </Text>
            </>
          ) : (
            <>
              <Text className="text-white font-bold text-lg mr-2">
                Place Order • ${orderTotal.toFixed(2)}
              </Text>
              <Ionicons name="checkmark-circle" size={20} color="white" />
            </>
          )}
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
}
