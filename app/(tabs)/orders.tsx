import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const orderTabs = [
  { id: 1, name: "Active", active: true },
  { id: 2, name: "Past", active: false },
];

const activeOrders = [
  {
    id: 1,
    restaurant: "Bella Italia",
    items: ["Margherita Pizza", "Caesar Salad"],
    total: "$28.50",
    status: "preparing",
    estimatedTime: "15-20 min",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop",
    orderNumber: "#12345",
    progress: 60,
  },
  {
    id: 2,
    restaurant: "Sushi Master",
    items: ["California Roll", "Salmon Sashimi", "Miso Soup"],
    total: "$45.99",
    status: "on_the_way",
    estimatedTime: "5-10 min",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
    orderNumber: "#12346",
    progress: 85,
  },
];

const pastOrders = [
  {
    id: 3,
    restaurant: "Burger House",
    items: ["Classic Burger", "French Fries", "Coke"],
    total: "$18.75",
    status: "delivered",
    date: "Yesterday, 7:30 PM",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop",
    orderNumber: "#12344",
    rating: 4.5,
  },
  {
    id: 4,
    restaurant: "Pizza Palace",
    items: ["Pepperoni Pizza", "Garlic Bread"],
    total: "$22.40",
    status: "delivered",
    date: "Dec 15, 2024, 8:15 PM",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
    orderNumber: "#12343",
    rating: 5.0,
  },
];

export default function OrdersScreen() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Orders</Text>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {orderTabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              onPress={() => setActiveTab(tab.id)}
              style={[
                styles.tab,
                activeTab === tab.id && styles.activeTab
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab.id && styles.activeTabText
                ]}
              >
                {tab.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 1 ? (
          <>
            {activeOrders.length > 0 ? (
              activeOrders.map((order, index) => (
                <View key={order.id} style={styles.orderCard}>
                  <TouchableOpacity style={styles.orderButton}>
                    <View style={styles.orderContent}>
                      <Image
                        source={{ uri: order.image }}
                        style={styles.orderImage}
                        resizeMode="cover"
                      />

                      <View style={styles.orderInfo}>
                        <View style={styles.orderHeader}>
                          <Text style={styles.restaurantName}>
                            {order.restaurant}
                          </Text>
                          <Text style={styles.orderNumber}>{order.orderNumber}</Text>
                        </View>

                        <Text style={styles.orderItems}>
                          {order.items.join(", ")}
                        </Text>

                        <View style={styles.orderFooter}>
                          <Text style={styles.orderTotal}>
                            {order.total}
                          </Text>
                          <View style={styles.statusBadge}>
                            <Text style={styles.statusText}>
                              {order.status === "preparing" ? "Preparing" : "On the way"}
                            </Text>
                          </View>
                        </View>

                        <View style={styles.progressContainer}>
                          <View style={styles.progressBar}>
                            <View
                              style={[styles.progressFill, { width: `${order.progress}%` }]}
                            />
                          </View>
                        </View>

                        <View style={styles.orderActions}>
                          <View style={styles.timeInfo}>
                            <Ionicons name="time-outline" size={16} color="#9ca3af" />
                            <Text style={styles.timeText}>
                              {order.estimatedTime}
                            </Text>
                          </View>
                          <TouchableOpacity style={styles.trackButton}>
                            <Text style={styles.trackButtonText}>Track Order</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  </TouchableOpacity>
                </View>
              ))
            ) : (
              <View style={styles.emptyState}>
                <Ionicons name="receipt-outline" size={64} color="#d1d5db" />
                <Text style={styles.emptyTitle}>
                  No active orders
                </Text>
                <Text style={styles.emptySubtitle}>
                  When you place an order, it will appear here
                </Text>
              </View>
            )}
          </>
        ) : (
          <>
            {pastOrders.length > 0 ? (
              pastOrders.map((order, index) => (
                <View key={order.id} style={styles.orderCard}>
                  <TouchableOpacity style={styles.orderButton}>
                    <View style={styles.orderContent}>
                      <Image
                        source={{ uri: order.image }}
                        style={styles.orderImage}
                        resizeMode="cover"
                      />

                      <View style={styles.orderInfo}>
                        <View style={styles.orderHeader}>
                          <Text style={styles.restaurantName}>
                            {order.restaurant}
                          </Text>
                          <Text style={styles.orderNumber}>{order.orderNumber}</Text>
                        </View>

                        <Text style={styles.orderItems}>
                          {order.items.join(", ")}
                        </Text>

                        <View style={styles.orderFooter}>
                          <Text style={styles.orderTotal}>
                            {order.total}
                          </Text>
                          <View style={styles.ratingContainer}>
                            <Ionicons name="star" size={16} color="#fbbf24" />
                            <Text style={styles.ratingText}>
                              {order.rating}
                            </Text>
                          </View>
                        </View>

                        <View style={styles.pastOrderActions}>
                          <Text style={styles.orderDate}>{order.date}</Text>
                          <View style={styles.actionButtons}>
                            <TouchableOpacity style={styles.reorderButton}>
                              <Text style={styles.reorderButtonText}>Reorder</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.rateButton}>
                              <Text style={styles.rateButtonText}>Rate</Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      </View>
                    </View>
                  </TouchableOpacity>
                </View>
              ))
            ) : (
              <View style={styles.emptyState}>
                <Ionicons name="time-outline" size={64} color="#d1d5db" />
                <Text style={styles.emptyTitle}>
                  No past orders
                </Text>
                <Text style={styles.emptySubtitle}>
                  Your order history will appear here
                </Text>
              </View>
            )}
          </>
        )}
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    fontWeight: '500',
    color: '#6b7280',
  },
  activeTabText: {
    color: '#111827',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  orderCard: {
    marginBottom: 16,
  },
  orderButton: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  orderContent: {
    flexDirection: 'row',
  },
  orderImage: {
    width: 64,
    height: 64,
    borderRadius: 16,
    marginRight: 16,
  },
  orderInfo: {
    flex: 1,
  },
  orderHeader: {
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
  orderNumber: {
    fontSize: 14,
    color: '#6b7280',
  },
  orderItems: {
    color: '#6b7280',
    fontSize: 14,
    marginBottom: 8,
  },
  orderFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  orderTotal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  statusBadge: {
    backgroundColor: '#fed7aa',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#f97316',
  },
  progressContainer: {
    marginBottom: 12,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
  },
  progressFill: {
    height: 8,
    backgroundColor: '#f97316',
    borderRadius: 4,
  },
  orderActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    color: '#6b7280',
    marginLeft: 4,
    fontSize: 14,
  },
  trackButton: {
    backgroundColor: '#f97316',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  trackButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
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
  pastOrderActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  orderDate: {
    color: '#6b7280',
    fontSize: 14,
  },
  actionButtons: {
    flexDirection: 'row',
  },
  reorderButton: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  reorderButtonText: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '500',
  },
  rateButton: {
    backgroundColor: '#f97316',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  rateButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyTitle: {
    color: '#6b7280',
    fontSize: 18,
    fontWeight: '500',
    marginTop: 16,
  },
  emptySubtitle: {
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 8,
  },
});
