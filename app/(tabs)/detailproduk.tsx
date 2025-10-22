import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DetailProduk() {
  const [quantity, setQuantity] = useState(1);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color="#3F3F3F" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="bag-outline" size={24} color="#3F3F3F" />
        </TouchableOpacity>
      </View>

      {/* Gambar Produk */}
      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/images/sepatu.jpeg')} // ganti dengan gambar kamu
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* Detail Produk */}
      <View style={styles.detailContainer}>
        <Text style={styles.productName}>Sepatu Sneakres Girls</Text>
        <Text style={styles.productSize}>Black and Pink</Text>

        {/* Counter */}
        <View style={styles.counter}>
          <TouchableOpacity
            style={styles.counterButton}
            onPress={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
          >
            <Text style={styles.counterText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.quantity}>{quantity}</Text>
          <TouchableOpacity
            style={styles.counterButton}
            onPress={() => setQuantity(quantity + 1)}
          >
            <Text style={styles.counterText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Deskripsi */}
        <Text style={styles.description}>
          Sepatu wanita yang sedang diminati banyak orang termasuk gen z 
        </Text>

        {/* Harga dan Tombol */}
        <View style={styles.bottomContainer}>
          <View>
            <Text style={styles.priceLabel}>Total price</Text>
            <Text style={styles.price}>Rp{(2000000* quantity).toFixed(2)}</Text>
          </View>
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addText}>Add to Basket</Text>
            <Ionicons name="cart-outline" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
  
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#B0CE88', // warna hijau lembut di tepi
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    backgroundColor: '#F8F6F1',
    borderRadius: 30,
    height: 320,
  },
  image: {
    width: 250,
    height: 250,
  },
  detailContainer: {
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 20,
    marginTop: -25,
    elevation: 5,
  },
  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3F3F3F',
  },
  productSize: {
    color: '#777',
    fontSize: 13,
    marginTop: 5,
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginTop: -25,
    backgroundColor: '#4C763B',
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  counterButton: {
    paddingHorizontal: 10,
  },
  counterText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  quantity: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 5,
  },
  description: {
    color: '#555',
    fontSize: 14,
    marginTop: 15,
    lineHeight: 20,
  },
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 25,
  },
  priceLabel: {
    color: '#777',
    fontSize: 13,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3F3F3F',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4C763B',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 30,
    gap: 8,
  },
  addText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
