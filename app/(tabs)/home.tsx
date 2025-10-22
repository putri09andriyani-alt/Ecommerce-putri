import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      {/* Logo di atas judul */}
      <Image
        source={require('../../assets/images/logo.png')} // ubah path sesuai lokasi logomu
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Judul toko */}
      <Text style={styles.title}>GaleryShopPutie</Text>
      <Text style={styles.subtitle}>Selamat Berbelanja </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#CADCAE',
  },
  logo: {
    width: 120, // ubah sesuai kebutuhan
    height: 120,
    marginBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4C763B',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: '#6B8E5C',
  },
});
