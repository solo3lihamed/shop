import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const filterOptions = [
  { id: 1, name: "All", active: true },
  { id: 2, name: "Fast Food", active: false },
  { id: 3, name: "Pizza", active: false },
  { id: 4, name: "Asian", active: false },
  { id: 5, name: "Desserts", active: false },
];

const restaurants = [
  {
    id: 1,
    name: "McDonald's",
    cuisine: "Fast Food",
    rating: 4.2,
    deliveryTime: "15-20 min",
    deliveryFee: "$1.99",
    image: "https://images.unsplash.com/photo-1552566090-a4c64d4e4a8d?w=400&h=300&fit=crop",
    distance: "0.5 km",
    promoted: true,
  },
  {
    id: 2,
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.6,
    deliveryTime: "25-30 min",
    deliveryFee: "$2.99",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
    distance: "1.2 km",
    promoted: false,
  },
  {
    id: 3,
    name: "Taco Bell",
    cuisine: "Mexican",
    rating: 4.1,
    deliveryTime: "20-25 min",
    deliveryFee: "$2.49",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    distance: "0.8 km",
    promoted: false,
  },
  {
    id: 4,
    name: "Starbucks",
    cuisine: "Coffee & Bakery",
    rating: 4.5,
    deliveryTime: "10-15 min",
    deliveryFee: "$1.49",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop",
    distance: "0.3 km",
    promoted: true,
  },
];

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState(1);
  const [filteredRestaurants, setFilteredRestaurants] = useState(restaurants);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (text.trim() === "") {
      setFilteredRestaurants(restaurants);
    } else {
      const filtered = restaurants.filter(
        (restaurant) =>
          restaurant.name.toLowerCase().includes(text.toLowerCase()) ||
          restaurant.cuisine.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredRestaurants(filtered);
    }
  };

  const handleFilterPress = (filterId: number, filterName: string) => {
    setActiveFilter(filterId);
    if (filterName === "All") {
      setFilteredRestaurants(restaurants);
    } else {
      const filtered = restaurants.filter((restaurant) =>
        restaurant.cuisine.toLowerCase().includes(filterName.toLowerCase())
      );
      setFilteredRestaurants(filtered);
    }
  };

  const renderRestaurant = ({ item }: { item: any }) => (
    <View style={styles.restaurantCard}>
      <TouchableOpacity style={styles.restaurantButton}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: item.image }}
            style={styles.restaurantImage}
            resizeMode="cover"
          />
          {item.promoted && (
            <View style={styles.promotedBadge}>
              <Text style={styles.promotedText}>Promoted</Text>
            </View>
          )}
          <TouchableOpacity style={styles.heartButton}>
            <Ionicons name="heart-outline" size={16} color="#374151" />
          </TouchableOpacity>
        </View>

        <View style={styles.restaurantInfo}>
          <View style={styles.restaurantHeader}>
            <Text style={styles.restaurantName}>{item.name}</Text>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={14} color="#fbbf24" />
              <Text style={styles.ratingText}>
                {item.rating}
              </Text>
            </View>
          </View>

          <Text style={styles.cuisineText}>{item.cuisine}</Text>

          <View style={styles.restaurantFooter}>
            <View style={styles.infoItem}>
              <Ionicons name="time-outline" size={14} color="#9ca3af" />
              <Text style={styles.infoText}>
                {item.deliveryTime}
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="location-outline" size={14} color="#9ca3af" />
              <Text style={styles.infoText}>{item.distance}</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="bicycle-outline" size={14} color="#9ca3af" />
              <Text style={styles.infoText}>
                {item.deliveryFee}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>
          Search Restaurants
        </Text>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#9ca3af" />
          <TextInput
            placeholder="Search restaurants, cuisines..."
            style={styles.searchInput}
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={handleSearch}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch("")}>
              <Ionicons name="close-circle" size={20} color="#9ca3af" />
            </TouchableOpacity>
          )}
        </View>

        {/* Filter Options */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.filtersRow}>
            {filterOptions.map((filter) => (
              <TouchableOpacity
                key={filter.id}
                onPress={() => handleFilterPress(filter.id, filter.name)}
                style={[
                  styles.filterButton,
                  activeFilter === filter.id && styles.activeFilterButton
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    activeFilter === filter.id && styles.activeFilterText
                  ]}
                >
                  {filter.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Results */}
      <View style={styles.resultsContainer}>
        <Text style={styles.resultsText}>
          {filteredRestaurants.length} restaurants found
        </Text>

        <FlatList
          data={filteredRestaurants}
          renderItem={renderRestaurant}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      </View>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    color: '#374151',
  },
  filtersRow: {
    flexDirection: 'row',
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#e5e7eb',
    marginRight: 12,
  },
  activeFilterButton: {
    backgroundColor: '#f97316',
  },
  filterText: {
    fontWeight: '500',
    color: '#374151',
  },
  activeFilterText: {
    color: 'white',
  },
  resultsContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  resultsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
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
  imageContainer: {
    position: 'relative',
  },
  restaurantImage: {
    width: '100%',
    height: 160,
  },
  promotedBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#f97316',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  promotedText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  heartButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    backgroundColor: 'white',
    borderRadius: 16,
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
    marginBottom: 4,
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
    fontSize: 14,
    fontWeight: '500',
  },
  cuisineText: {
    color: '#6b7280',
    fontSize: 14,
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
    fontSize: 12,
  },
});
