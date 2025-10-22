import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Kategori() {
  const [activeTab, setActiveTab] = useState('Face');
  const categories = ['Face', 'Body', 'Hair', 'Gifts'];

  const products = [
    {
      id: 1,
      name: 'Laptop',
      desc: 'Pink',
      price: 'Rp. 2.500.000',
      image: require('../../assets/images/laptop.jpg'),
    },
    {
      id: 2,
      name: 'Sepatu Sneakers ',
      desc: 'Black and pink',
      price: 'Rp. 2.000.000',
      image: require('../../assets/images/sepatu.jpeg'),
    },
    {
      id: 3,
      name: 'Motor',
      desc: 'Vespa Pink',
      price: 'Rp. 3.000.000',
      image: require('../../assets/images/motor.jpg'),
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="menu-outline" size={24} color="#3F3F3F" />
        </TouchableOpacity>
        <View>
          <Text style={styles.welcome}>Welcome,</Text>
          <Text style={styles.name}>Putri</Text>
        </View>
        <Image
          source={require('../../assets/images/puti.jpg')}
          style={styles.profile}
        />
      </View>

      {/* Search bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#4C763B" />
        <TextInput
          placeholder="Search"
          placeholderTextColor="#4C763B"
          style={styles.searchInput}
        />
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="options-outline" size={20} color="#4C763B" />
        </TouchableOpacity>
      </View>

      {/* Category Tabs */}
      <View style={styles.tabs}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.tabItem, activeTab === cat && styles.activeTab]}
            onPress={() => setActiveTab(cat)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === cat && styles.activeTabText,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Product List */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {products.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={item.image} style={styles.productImage} />
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productDesc}>{item.desc}</Text>
            <View style={styles.priceRow}>
              <Text style={styles.price}>{item.price}</Text>
              <TouchableOpacity style={styles.addButton}>
                <Ionicons name="add" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Popular Section */}
      <View style={styles.popularSection}>
        <Text style={styles.popularTitle}>Popular products</Text>
        <View style={styles.popularItem}>
          <Text style={styles.popularName}>Sepatu Sneakers</Text>
          <Text style={styles.popularDesc}>Black and Pink</Text>
          <Text style={styles.popularPrice}>Rp. 2.000.000</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#B0CE88',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  welcome: {
    fontSize: 14,
    color: '#043915',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#043915',
  },
  profile: {
    width: 35,
    height: 35,
    borderRadius: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#043915',
    borderRadius: 12,
    marginTop: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#B0CE88',
    marginLeft: 8,
  },
  filterButton: {
    backgroundColor: '#B0CE88',
    padding: 8,
    borderRadius: 10,
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
  },
  tabItem: {
    paddingVertical: 6,
  },
  tabText: {
    fontSize: 15,
    color: '#999',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#4C763B',
  },
  activeTabText: {
    color: '#3F3F3F',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#F7F4EA',
    width: 180,
    borderRadius: 15,
    marginTop: 20,
    marginRight: 15,
    padding: 15,
  },
  productImage: {
    width: 130,
    height: 130,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3F3F3F',
  },
  productDesc: {
    color: '#888',
    fontSize: 12,
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    color: '#3F3F3F',
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#4C763B',
    borderRadius: 15,
    padding: 6,
  },
  popularSection: {
    marginTop: 25,
  },
  popularTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3F3F3F',
    marginBottom: 10,
  },
  popularItem: {
    backgroundColor: '#F7F4EA',
    borderRadius: 12,
    padding: 15,
  },
  popularName: {
    fontWeight: 'bold',
    color: '#3F3F3F',
  },
  popularDesc: {
    color: '#888',
    fontSize: 12,
  },
  popularPrice: {
    marginTop: 5,
    fontWeight: '600',
    color: '#3F3F3F',
  },
});
