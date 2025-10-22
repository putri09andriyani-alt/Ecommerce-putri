import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Profil() {
  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#4C763B" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.headerIcons}>
          <Ionicons name="mail-outline" size={22} color="#4C763B" style={styles.icon} />
          <Ionicons name="notifications-outline" size={22} color="#4C763B" />
        </View>
      </View>

      {/* Profile Info */}
      <View style={styles.profileSection}>
        <Image source={require('../../assets/images/puti.jpg')} style={styles.profileImage} />
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>Putri Andriyani</Text>
          <Text style={styles.profileEmail}>putiedyn@gmail.com</Text>
        </View>
      </View>

      {/* Shortcuts */}
      <View style={styles.shortcutContainer}>
        <TouchableOpacity style={styles.shortcutItem}>
          <Ionicons name="cube-outline" size={24} color="#4C763B" />
          <Text style={styles.shortcutText}>My Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.shortcutItem}>
          <Ionicons name="pricetag-outline" size={24} color="#4C763B" />
          <Text style={styles.shortcutText}>Promo Code</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.shortcutItem}>
          <Ionicons name="people-outline" size={24} color="#4C763B" />
          <Text style={styles.shortcutText}>Following</Text>
        </TouchableOpacity>
      </View>

      {/* General Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>General Setting</Text>
        {[
          { icon: 'person-outline', label: 'My Account' },
          { icon: 'card-outline', label: 'Payment Methods' },
          { icon: 'location-outline', label: 'My Address' },
          { icon: 'notifications-outline', label: 'Notifications' },
        ].map((item, index) => (
          <TouchableOpacity key={index} style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Ionicons name={item.icon as any} size={22} color="#4C763B" />
              <Text style={styles.menuText}>{item.label}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#B0CE88" />
          </TouchableOpacity>
        ))}
      </View>

      {/* Other */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Other</Text>
        {[
          { icon: 'chatbox-outline', label: 'Contact Preferences' },
          { icon: 'document-text-outline', label: 'Terms & Conditions' },
          { icon: 'shield-checkmark-outline', label: 'Privacy Policy' },
        ].map((item, index) => (
          <TouchableOpacity key={index} style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Ionicons name={item.icon as any} size={22} color="#4C763B" />
              <Text style={styles.menuText}>{item.label}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#B0CE88" />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F9F1',
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4C763B',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  icon: {
    marginRight: 15,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F0D6',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  profileImage: {
    width: 65,
    height: 65,
    borderRadius: 32,
    marginRight: 15,
  },
  profileInfo: {
    flexDirection: 'column',
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4C763B',
  },
  profileEmail: {
    fontSize: 14,
    color: '#6B8E5C',
  },
  shortcutContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    marginBottom: 20,
  },
  shortcutItem: {
    alignItems: 'center',
    flex: 1,
  },
  shortcutText: {
    color: '#4C763B',
    fontSize: 13,
    marginTop: 6,
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#4C763B',
    marginBottom: 8,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuText: {
    fontSize: 15,
    color: '#4C763B',
    marginLeft: 12,
  },
});

