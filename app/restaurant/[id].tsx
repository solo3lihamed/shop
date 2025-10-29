import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import Animated, { 
  FadeInDown, 
  FadeInUp,
  SlideInRight,
  BounceIn,
  interpolate,
  useAnimatedScrollHandler,
  useSharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

const menuCategories = [
  { id: 1, name: "Popular", active: true },
  { id: 2, name: "Pizza", active: false },
  { id: 3, name: "Pasta", active: false },
  { id: 4, name: "Salads", active: false },
  { id: 5, name: "Desserts", active: false },
];

const menuItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    description: "Fresh tomatoes, mozzarella, basil, olive oil",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=300&fit=crop",
    category: "Pizza",
    popular: true,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    name: "Pepperoni Pizza",
    description: "Pepperoni, mozzarella, tomato sauce",
    price: 21.99,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop",
    category: "Pizza",
    popular: true,
    rating: 4.7,
    reviews: 89,
  },
  {
    id: 3,
    name: "Caesar Salad",
    description: "Romaine lettuce, parmesan, croutons, caesar dressing",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
    category: "Salads",
    popular: false,
    rating: 4.5,
    reviews: 67,
  },
  {
    id: 4,
    name: "Spaghetti Carbonara",
    description: "Spaghetti, eggs, parmesan, pancetta, black pepper",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
    category: "Pasta",
    popular: true,
    rating: 4.9,
    reviews: 156,
  },
];

export default function RestaurantDetailScreen() {
  const { id } = useLocalSearchParams();
  const [activeCategory, setActiveCategory] = useState(1);
  const [cartItems, setCartItems] = useState<{[key: number]: number}>({});
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const headerStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scrollY.value, [0, 200], [0, 1], 'clamp');
    return {
      opacity,
    };
  });

  const imageStyle = useAnimatedStyle(() => {
    const scale = interpolate(scrollY.value, [-100, 0], [1.2, 1], 'clamp');
    const translateY = interpolate(scrollY.value, [-100, 0], [-50, 0], 'clamp');
    return {
      transform: [{ scale }, { translateY }],
    };
  });

  const addToCart = (itemId: number) => {
    setCartItems(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const removeFromCart = (itemId: number) => {
    setCartItems(prev => ({
      ...prev,
      [itemId]: Math.max((prev[itemId] || 0) - 1, 0)
    }));
  };

  const getTotalItems = () => {
    return Object.values(cartItems).reduce((sum, count) => sum + count, 0);
  };

  const getTotalPrice = () => {
    return Object.entries(cartItems).reduce((sum, [itemId, count]) => {
      const item = menuItems.find(item => item.id === parseInt(itemId));
      return sum + (item?.price || 0) * count;
    }, 0);
  };

  return (
    <View className="flex-1 bg-white">
      {/* Animated Header */}
      <Animated.View 
        style={[headerStyle]}
        className="absolute top-0 left-0 right-0 z-10 bg-white border-b border-gray-100"
      >
        <SafeAreaView>
          <View className="flex-row items-center justify-between px-6 py-4">
            <TouchableOpacity 
              onPress={() => router.back()}
              className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
            >
              <Ionicons name="arrow-back" size={20} color="#374151" />
            </TouchableOpacity>
            <Text className="text-lg font-bold text-gray-900">Bella Italia</Text>
            <TouchableOpacity className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center">
              <Ionicons name="heart-outline" size={20} color="#374151" />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Animated.View>

      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      >
        {/* Restaurant Image */}
        <View className="relative" style={{ height: height * 0.3 }}>
          <Animated.Image
            style={[imageStyle, { width: '100%', height: '100%' }]}
            source={{
              uri: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop",
            }}
            resizeMode="cover"
          />
          
          {/* Overlay Controls */}
          <View className="absolute top-0 left-0 right-0">
            <SafeAreaView>
              <View className="flex-row items-center justify-between px-6 py-4">
                <TouchableOpacity 
                  onPress={() => router.back()}
                  className="w-10 h-10 bg-black/20 rounded-full items-center justify-center"
                >
                  <Ionicons name="arrow-back" size={20} color="white" />
                </TouchableOpacity>
                <TouchableOpacity className="w-10 h-10 bg-black/20 rounded-full items-center justify-center">
                  <Ionicons name="heart-outline" size={20} color="white" />
                </TouchableOpacity>
              </View>
            </SafeAreaView>
          </View>
        </View>

        {/* Restaurant Info */}
        <Animated.View 
          entering={FadeInUp.delay(200)}
          className="px-6 py-6 bg-white -mt-6 rounded-t-3xl"
        >
          <View className="flex-row items-start justify-between mb-4">
            <View className="flex-1">
              <Text className="text-2xl font-bold text-gray-900 mb-2">
                Bella Italia
              </Text>
              <Text className="text-gray-600 mb-3">
                Authentic Italian cuisine with fresh ingredients
              </Text>
              
              <View className="flex-row items-center space-x-4">
                <View className="flex-row items-center">
                  <Ionicons name="star" size={16} color="#fbbf24" />
                  <Text className="text-gray-700 ml-1 font-medium">4.8</Text>
                  <Text className="text-gray-500 ml-1">(200+ reviews)</Text>
                </View>
                <View className="flex-row items-center">
                  <Ionicons name="time-outline" size={16} color="#9ca3af" />
                  <Text className="text-gray-600 ml-1">25-30 min</Text>
                </View>
                <View className="flex-row items-center">
                  <Ionicons name="bicycle-outline" size={16} color="#9ca3af" />
                  <Text className="text-gray-600 ml-1">$2.99</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Promotional Banner */}
          <View className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6">
            <View className="flex-row items-center">
              <View className="w-8 h-8 bg-green-500 rounded-full items-center justify-center mr-3">
                <Ionicons name="checkmark" size={16} color="white" />
              </View>
              <Text className="text-green-700 font-medium">
                Free delivery on orders over $25
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Menu Categories */}
        <View className="px-6 mb-4">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row space-x-3">
              {menuCategories.map((category, index) => (
                <Animated.View
                  key={category.id}
                  entering={SlideInRight.delay(300 + index * 100)}
                >
                  <TouchableOpacity
                    onPress={() => setActiveCategory(category.id)}
                    className={`px-6 py-3 rounded-full ${
                      activeCategory === category.id
                        ? "bg-orange-500"
                        : "bg-gray-100"
                    }`}
                  >
                    <Text
                      className={`font-medium ${
                        activeCategory === category.id
                          ? "text-white"
                          : "text-gray-700"
                      }`}
                    >
                      {category.name}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Menu Items */}
        <View className="px-6 pb-32">
          {menuItems.map((item, index) => (
            <Animated.View
              key={item.id}
              entering={FadeInUp.delay(400 + index * 100)}
              className="mb-6"
            >
              <View className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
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
                      
                      {cartItems[item.id] ? (
                        <View className="flex-row items-center space-x-3">
                          <TouchableOpacity
                            onPress={() => removeFromCart(item.id)}
                            className="w-8 h-8 bg-orange-100 rounded-full items-center justify-center"
                          >
                            <Ionicons name="remove" size={16} color="#f97316" />
                          </TouchableOpacity>
                          <Text className="text-lg font-bold text-gray-900 min-w-[20px] text-center">
                            {cartItems[item.id]}
                          </Text>
                          <TouchableOpacity
                            onPress={() => addToCart(item.id)}
                            className="w-8 h-8 bg-orange-500 rounded-full items-center justify-center"
                          >
                            <Ionicons name="add" size={16} color="white" />
                          </TouchableOpacity>
                        </View>
                      ) : (
                        <TouchableOpacity
                          onPress={() => addToCart(item.id)}
                          className="bg-orange-500 px-4 py-2 rounded-full"
                        >
                          <Text className="text-white font-medium">Add</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                  
                  <Image
                    source={{ uri: item.image }}
                    className="w-24 h-24 m-4 rounded-2xl"
                    resizeMode="cover"
                  />
                </View>
              </View>
            </Animated.View>
          ))}
        </View>
      </Animated.ScrollView>

      {/* Cart Button */}
      {getTotalItems() > 0 && (
        <Animated.View 
          entering={BounceIn}
          className="absolute bottom-8 left-6 right-6"
        >
          <TouchableOpacity 
            onPress={() => router.push('/cart')}
            className="bg-orange-500 rounded-2xl p-4 flex-row items-center justify-between shadow-lg"
          >
            <View className="flex-row items-center">
              <View className="w-8 h-8 bg-white/20 rounded-full items-center justify-center mr-3">
                <Text className="text-white font-bold">{getTotalItems()}</Text>
              </View>
              <Text className="text-white font-bold text-lg">View Cart</Text>
            </View>
            <Text className="text-white font-bold text-lg">
              ${getTotalPrice().toFixed(2)}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
  );
}
