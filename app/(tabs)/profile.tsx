import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const menuItems = [
  {
    id: 1,
    title: "Payment Methods",
    icon: "card-outline",
    color: "#10b981",
    hasSwitch: false,
  },
  {
    id: 2,
    title: "Delivery Address",
    icon: "location-outline",
    color: "#3b82f6",
    hasSwitch: false,
  },
  {
    id: 3,
    title: "Notifications",
    icon: "notifications-outline",
    color: "#f59e0b",
    hasSwitch: true,
    switchValue: true,
  },
  {
    id: 4,
    title: "Dark Mode",
    icon: "moon-outline",
    color: "#6366f1",
    hasSwitch: true,
    switchValue: false,
  },
  {
    id: 5,
    title: "Language",
    icon: "language-outline",
    color: "#ec4899",
    hasSwitch: false,
  },
  {
    id: 6,
    title: "Help & Support",
    icon: "help-circle-outline",
    color: "#8b5cf6",
    hasSwitch: false,
  },
  {
    id: 7,
    title: "Privacy Policy",
    icon: "shield-outline",
    color: "#06b6d4",
    hasSwitch: false,
  },
  {
    id: 8,
    title: "Terms of Service",
    icon: "document-text-outline",
    color: "#84cc16",
    hasSwitch: false,
  },
];

const stats = [
  { id: 1, label: "Orders", value: "24", icon: "receipt-outline" },
  { id: 2, label: "Reviews", value: "18", icon: "star-outline" },
  { id: 3, label: "Points", value: "1,250", icon: "trophy-outline" },
];

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = React.useState(false);

  const handleSwitchToggle = (itemId: number, value: boolean) => {
    if (itemId === 3) {
      setNotificationsEnabled(value);
    } else if (itemId === 4) {
      setDarkModeEnabled(value);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Text style={styles.title}>Profile</Text>
            <TouchableOpacity style={styles.settingsButton}>
              <Ionicons name="settings-outline" size={24} color="#374151" />
            </TouchableOpacity>
          </View>

          {/* User Info */}
          <View style={styles.userInfo}>
            <View style={styles.avatarContainer}>
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
                }}
                style={styles.avatar}
              />
              <TouchableOpacity style={styles.cameraButton}>
                <Ionicons name="camera" size={16} color="white" />
              </TouchableOpacity>
            </View>

            <Text style={styles.userName}>
              John Doe
            </Text>
            <Text style={styles.userEmail}>john.doe@email.com</Text>

            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editButtonText}>Edit Profile</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statsCard}>
            <Text style={styles.statsTitle}>
              Your Activity
            </Text>
            <View style={styles.statsRow}>
              {stats.map((stat) => (
                <View key={stat.id} style={styles.statItem}>
                  <View style={styles.statIcon}>
                    <Ionicons name={stat.icon as any} size={24} color="#f97316" />
                  </View>
                  <Text style={styles.statValue}>
                    {stat.value}
                  </Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          <Text style={styles.menuTitle}>
            Settings
          </Text>

          <View style={styles.menuCard}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.menuItem,
                  index !== menuItems.length - 1 && styles.menuItemBorder
                ]}
                disabled={item.hasSwitch}
              >
                <View style={styles.menuItemLeft}>
                  <View
                    style={[
                      styles.menuItemIcon,
                      { backgroundColor: `${item.color}20` }
                    ]}
                  >
                    <Ionicons
                      name={item.icon as any}
                      size={20}
                      color={item.color}
                    />
                  </View>
                  <Text style={styles.menuItemText}>
                    {item.title}
                  </Text>
                </View>

                {item.hasSwitch ? (
                  <Switch
                    value={item.id === 3 ? notificationsEnabled : darkModeEnabled}
                    onValueChange={(value) => handleSwitchToggle(item.id, value)}
                    trackColor={{ false: "#e5e7eb", true: "#fed7aa" }}
                    thumbColor={
                      (item.id === 3 ? notificationsEnabled : darkModeEnabled)
                        ? "#f97316"
                        : "#9ca3af"
                    }
                  />
                ) : (
                  <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <TouchableOpacity style={styles.logoutButton}>
            <View style={styles.logoutContent}>
              <Ionicons name="log-out-outline" size={20} color="#ef4444" />
              <Text style={styles.logoutText}>Logout</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Version 1.0.0</Text>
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
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  settingsButton: {
    padding: 8,
    backgroundColor: '#f3f4f6',
    borderRadius: 20,
  },
  userInfo: {
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  cameraButton: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 32,
    height: 32,
    backgroundColor: '#f97316',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  userEmail: {
    color: '#6b7280',
    marginBottom: 16,
  },
  editButton: {
    backgroundColor: '#f97316',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
  },
  editButtonText: {
    color: 'white',
    fontWeight: '500',
  },
  statsContainer: {
    marginHorizontal: 24,
    marginVertical: 24,
  },
  statsCard: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#fed7aa',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  statLabel: {
    color: '#6b7280',
    fontSize: 14,
  },
  menuContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  menuCard: {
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
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuItemText: {
    color: '#111827',
    fontWeight: '500',
    flex: 1,
  },
  logoutContainer: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  logoutButton: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
    borderRadius: 24,
    padding: 16,
  },
  logoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    color: '#ef4444',
    fontWeight: '500',
    marginLeft: 8,
  },
  versionContainer: {
    alignItems: 'center',
    paddingBottom: 32,
  },
  versionText: {
    color: '#9ca3af',
    fontSize: 14,
  },
});
