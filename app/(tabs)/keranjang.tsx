import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function Keranjang() {
  const cartItems = [
    {
      id: '1',
      name: 'Sepatu Sneakres girls',
      price: 20000,
      color: 'black and pink',
      image: require('../../assets/images/sepatu.jpeg'),
    },
    {
      id: '2',
      name: 'Winter Sweaters and Pullovers',
      price: 15.2,
      color: 'Light Blue',
      image: require('../../assets/images/baju.jpg'),
    },
    {
      id: '3',
      name: 'Winter Sweaters and Pullovers',
      price: 15.2,
      color: 'Pink',
      image: require('../../assets/images/laptop.jpg'),
    },
    {
        id: '4',
      name: 'Winter Sweaters and Pullovers',
      price: 15.2,
      color: 'Pink',
      image: require('../../assets/images/tas.jpg'),
    },
    {
        id: '5',
      name: 'Winter Sweaters and Pullovers',
      price: 15.2,
      color: 'Pink',
      image: require('../../assets/images/makeup.jpg'),
    },
    {
        id: '6',
      name: 'Winter Sweaters and Pullovers',
      price: 15.2,
      color: 'Pink',
      image: require('../../assets/images/motor.jpg'),
    }
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color="#4C763B" />
        <Text style={styles.headerTitle}>SHOPPING CART</Text>
        <Ionicons name="search" size={22} color="#4C763B" />
      </View>

      {/* Daftar Produk */}
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <View style={styles.leftSection}>
              <Ionicons name="checkmark-circle" size={22} color="#B0CE88" />
              <Image source={item.image} style={styles.image} />
            </View>

            <View style={styles.infoSection}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.price}>${item.price.toFixed(2)}</Text>
              <Text style={styles.details}>
               Brand : Adidas {'\n'}
                Color: {item.color}{'\n'}
                Delivery time: 7–15 days
              </Text>
            </View>

            <View style={styles.rightSection}>
              <TouchableOpacity>
                <Ionicons name="add-circle-outline" size={22} color="#4C763B" />
              </TouchableOpacity>
              <Text style={styles.quantity}>1</Text>
              <TouchableOpacity>
                <Ionicons
                  name="remove-circle-outline"
                  size={22}
                  color="#4C763B"
                />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Bagian Checkout */}
      <View style={styles.checkoutSection}>
        <TouchableOpacity style={styles.checkoutButton}>
          <Text style={styles.checkoutText}>Checkout Now</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.continueText}>Continue Shopping</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ----------------- STYLES -----------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F9F1',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 45,
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 0.5,
    borderBottomColor: '#DDE8CC',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4C763B',
  },
  itemContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 12,
    marginTop: 10,
    borderRadius: 10,
    padding: 10,
    elevation: 2,
  },
  leftSection: {
    alignItems: 'center',
    marginRight: 10,
  },
  image: {
    width: 65,
    height: 65,
    borderRadius: 8,
    marginTop: 5,
  },
  infoSection: {
    flex: 1,
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4C763B',
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4C763B',
    marginVertical: 3,
  },
  details: {
    fontSize: 12,
    color: '#6B8E5C',
  },
  rightSection: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    fontSize: 14,
    marginVertical: 5,
    color: '#4C763B',
  },
  checkoutSection: {
    paddingVertical: 20,
    alignItems: 'center',
    backgroundColor: '#F6F9F1',
    borderTopWidth: 1,
    borderTopColor: '#DDE8CC',
  },
  checkoutButton: {
    backgroundColor: '#4C763B',
    paddingVertical: 12,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginBottom: 10,
  },
  checkoutText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  continueText: {
    color: '#6B8E5C',
    fontSize: 14,
  },
});
