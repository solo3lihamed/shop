import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Dimensions,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  FadeInDown,
  FadeInRight,
  FadeInUp,
  SlideInLeft,
  BounceIn
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

const getCategoryColor = (colorClass: string) => {
  const colorMap: { [key: string]: string } = {
    'bg-red-100': '#fee2e2',
    'bg-yellow-100': '#fef3c7',
    'bg-green-100': '#dcfce7',
    'bg-pink-100': '#fce7f3',
    'bg-orange-100': '#fed7aa',
    'bg-emerald-100': '#d1fae5',
  };
  return colorMap[colorClass] || '#f3f4f6';
};

const categories = [
  { id: 1, name: "Pizza", icon: "🍕", color: "bg-red-100" },
  { id: 2, name: "Burger", icon: "🍔", color: "bg-yellow-100" },
  { id: 3, name: "Sushi", icon: "🍣", color: "bg-green-100" },
  { id: 4, name: "Dessert", icon: "🍰", color: "bg-pink-100" },
  { id: 5, name: "Coffee", icon: "☕", color: "bg-orange-100" },
  { id: 6, name: "Salad", icon: "🥗", color: "bg-emerald-100" },
];

const featuredRestaurants = [
  {
    id: 1,
    name: "Bella Italia",
    cuisine: "Italian",
    rating: 4.8,
    deliveryTime: "25-30 min",
    deliveryFee: "$2.99",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop",
    discount: "20% OFF",
  },
  {
    id: 2,
    name: "Sushi Master",
    cuisine: "Japanese",
    rating: 4.9,
    deliveryTime: "30-35 min",
    deliveryFee: "$3.99",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
    discount: "Free Delivery",
  },
  {
    id: 3,
    name: "Burger House",
    cuisine: "American",
    rating: 4.7,
    deliveryTime: "20-25 min",
    deliveryFee: "$1.99",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop",
    discount: "Buy 1 Get 1",
  },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Animated.View
          entering={FadeInDown.delay(100)}
          style={styles.header}
        >
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.deliverToText}>Deliver to</Text>
              <View style={styles.locationRow}>
                <Ionicons name="location" size={16} color="#f97316" />
                <Text style={styles.locationText}>
                  New York, NY
                </Text>
                <Ionicons name="chevron-down" size={16} color="#6b7280" />
              </View>
            </View>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications-outline" size={24} color="#374151" />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <Animated.View
            entering={FadeInUp.delay(200)}
            style={styles.searchBar}
          >
            <Ionicons name="search" size={20} color="#9ca3af" />
            <TextInput
              placeholder="Search for restaurants or food"
              style={styles.searchInput}
              placeholderTextColor="#9ca3af"
            />
            <TouchableOpacity style={styles.optionsButton}>
              <Ionicons name="options" size={20} color="#9ca3af" />
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>

        {/* Promotional Banner */}
        <Animated.View
          entering={SlideInLeft.delay(300)}
          style={styles.bannerContainer}
        >
          <View style={styles.banner}>
            <Text style={styles.bannerTitle}>
              Free Delivery
            </Text>
            <Text style={styles.bannerSubtitle}>
              On orders over $30
            </Text>
            <TouchableOpacity style={styles.bannerButton}>
              <Text style={styles.bannerButtonText}>Order Now</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Categories */}
        <View style={styles.categoriesContainer}>
          <Animated.Text
            entering={FadeInRight.delay(400)}
            style={styles.sectionTitle}
          >
            Categories
          </Animated.Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.categoriesRow}>
              {categories.map((category, index) => (
                <Animated.View
                  key={category.id}
                  entering={BounceIn.delay(500 + index * 100)}
                  style={styles.categoryItem}
                >
                  <TouchableOpacity style={styles.categoryButton}>
                    <View style={[styles.categoryIcon, { backgroundColor: getCategoryColor(category.color) }]}>
                      <Text style={styles.categoryEmoji}>{category.icon}</Text>
                    </View>
                    <Text style={styles.categoryName}>
                      {category.name}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Featured Restaurants */}
        <View style={styles.restaurantsContainer}>
          <View style={styles.restaurantsHeader}>
            <Animated.Text
              entering={FadeInRight.delay(600)}
              style={styles.sectionTitle}
            >
              Featured Restaurants
            </Animated.Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {featuredRestaurants.map((restaurant, index) => (
            <Animated.View
              key={restaurant.id}
              entering={FadeInUp.delay(700 + index * 100)}
              style={styles.restaurantCard}
            >
              <TouchableOpacity style={styles.restaurantButton}>
                <View style={styles.restaurantImageContainer}>
                  <Image
                    source={{ uri: restaurant.image }}
                    style={styles.restaurantImage}
                    resizeMode="cover"
                  />
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>
                      {restaurant.discount}
                    </Text>
                  </View>
                  <TouchableOpacity style={styles.heartButton}>
                    <Ionicons name="heart-outline" size={20} color="#374151" />
                  </TouchableOpacity>
                </View>

                <View style={styles.restaurantInfo}>
                  <View style={styles.restaurantHeader}>
                    <Text style={styles.restaurantName}>
                      {restaurant.name}
                    </Text>
                    <View style={styles.ratingContainer}>
                      <Ionicons name="star" size={16} color="#fbbf24" />
                      <Text style={styles.ratingText}>
                        {restaurant.rating}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.cuisineText}>{restaurant.cuisine}</Text>

                  <View style={styles.restaurantFooter}>
                    <View style={styles.infoItem}>
                      <Ionicons name="time-outline" size={16} color="#9ca3af" />
                      <Text style={styles.infoText}>
                        {restaurant.deliveryTime}
                      </Text>
                    </View>
                    <View style={styles.infoItem}>
                      <Ionicons name="bicycle-outline" size={16} color="#9ca3af" />
                      <Text style={styles.infoText}>
                        {restaurant.deliveryFee}
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: 'white',
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  deliverToText: {
    color: '#6b7280',
    fontSize: 14,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    color: '#111827',
    fontWeight: 'bold',
    fontSize: 18,
    marginLeft: 4,
  },
  notificationButton: {
    padding: 8,
    backgroundColor: '#f3f4f6',
    borderRadius: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    color: '#374151',
  },
  optionsButton: {
    padding: 4,
  },
  bannerContainer: {
    marginHorizontal: 24,
    marginVertical: 16,
  },
  banner: {
    backgroundColor: '#f97316',
    borderRadius: 24,
    padding: 24,
  },
  bannerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  bannerSubtitle: {
    color: 'white',
    fontSize: 16,
    opacity: 0.9,
    marginBottom: 16,
  },
  bannerButton: {
    backgroundColor: 'white',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  bannerButtonText: {
    color: '#f97316',
    fontWeight: 'bold',
  },
  categoriesContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  categoriesRow: {
    flexDirection: 'row',
  },
  categoryItem: {
    marginRight: 16,
  },
  categoryButton: {
    alignItems: 'center',
  },
  categoryIcon: {
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryEmoji: {
    fontSize: 24,
  },
  categoryName: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '500',
  },
  restaurantsContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  restaurantsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  seeAllText: {
    color: '#f97316',
    fontWeight: '500',
  },
  restaurantCard: {
    marginBottom: 16,
  },
  restaurantButton: {
    backgroundColor: 'white',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  restaurantImageContainer: {
    position: 'relative',
  },
  restaurantImage: {
    width: '100%',
    height: 192,
  },
  discountBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: '#ef4444',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  discountText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  heartButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  restaurantInfo: {
    padding: 16,
  },
  restaurantHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    color: '#374151',
    marginLeft: 4,
    fontWeight: '500',
  },
  cuisineText: {
    color: '#6b7280',
    marginBottom: 12,
  },
  restaurantFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    color: '#6b7280',
    marginLeft: 4,
    fontSize: 14,
  },
});
