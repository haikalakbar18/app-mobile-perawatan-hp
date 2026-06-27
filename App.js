// App.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView, StatusBar, ImageBackground } from 'react-native';
import { GADGET_TYPES, SERVICE_CATALOG } from './servicesData';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [cart, setCart] = useState([]);

  // Fungsi Filter Data berdasarkan Kategori Tab
  const filteredCatalog = selectedCategory === 'Semua'
    ? SERVICE_CATALOG
    : SERVICE_CATALOG.filter(item => item.category === selectedCategory);

  // Fungsi Tambah atau Hapus Layanan dari Nota (Toggle)
  const toggleService = (item) => {
    const isExist = cart.find(cartItem => cartItem.id === item.id);
    if (isExist) {
      setCart(cart.filter(cartItem => cartItem.id !== item.id));
    } else {
      setCart([...cart, item]);
    }
  };

  // Fungsi untuk mengosongkan semua pilihan
  const resetCart = () => {
    setCart([]);
  };

  // Fungsi Logika Menghitung Total Biaya
  const totalBiaya = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    // 1. BACKGROUND LUAR: Menampilkan wallpaper toko gadget full se-layar monitor laptop kamu
    <ImageBackground 
      source={require('./assets/wallpaper.jpg')} 
      style={styles.fullScreenWrapper}
      resizeMode="cover"
    >
      {/* Overlay redup tipis di area luar agar wallpaper kanan-kiri kelihatan sinematik */}
      <View style={styles.outerOverlay}>
        
        {/* 2. CONTAINER UTAMA: Ada jarak kanan-kiri, tapi TINGGI MENTOK 100% dari atas sampai bawah layar */}
        <SafeAreaView style={styles.appContainerMain}>
          <StatusBar barStyle="light-content" />
          
          {/* HEADER APLIKASI (Glassmorphism Murni) */}
          <View style={[styles.header, styles.glassPane]}>
            <Text style={styles.title}>Gadget Care</Text>
            <Text style={styles.subtitle}>Katalog & Estimasi Biaya Perawatan</Text>
            
            {/* TOMBOL RESET */}
            {cart.length > 0 && (
              <TouchableOpacity style={styles.resetButton} onPress={resetCart} activeOpacity={0.7}>
                <Text style={styles.resetText}>Hapus Semua Pilihan</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* TABS FILTER KATEGORI */}
          <View style={[styles.filterContainer, styles.glassPane]}>
            {GADGET_TYPES.map(category => (
              <TouchableOpacity
                key={category}
                style={[styles.filterButton, selectedCategory === category && styles.filterActive]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text style={[styles.filterText, selectedCategory === category && styles.textActive]}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* DAFTAR LAYANAN SERVIS (Kaca Transparan Nyata) */}
          <FlatList
            data={filteredCatalog}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 10 }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const isSelected = cart.some(cartItem => cartItem.id === item.id);
              return (
                <TouchableOpacity 
                  style={[styles.card, styles.glassPane, isSelected && styles.cardSelected]} 
                  onPress={() => toggleService(item)}
                  activeOpacity={0.7}
                >
                  <View style={styles.cardLeft}>
                    <Text style={styles.serviceName}>{item.name}</Text>
                    <Text style={styles.serviceMeta}>
                      {item.category} • ⏱️ {item.time}
                    </Text>
                  </View>
                  
                  {/* SOLUSI HARGA: Transparan murni, tanpa kotak putih jelek. 
                      Warna diganti Hijau Neon tebal dengan bayangan hitam agar sangat jelas dibaca! */}
                  <Text style={styles.servicePrice}>
                    Rp {item.price.toLocaleString('id-ID')}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />

          {/* RINGKASAN NOTA / FOOTER TOTAL BIAYA */}
          <View style={[styles.footer, styles.glassPane]}>
            <View style={styles.footerRow}>
              <Text style={styles.footerLabel}>Layanan Terpilih:</Text>
              <Text style={styles.footerValue}>{cart.length} Item</Text>
            </View>
            <View style={[styles.footerRow, { marginTop: 10 }]}>
              <Text style={styles.totalLabel}>Total Estimasi:</Text>
              <Text style={styles.totalPrice}>Rp {totalBiaya.toLocaleString('id-ID')}</Text>
            </View>
          </View>
        </SafeAreaView>

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  // Menjamin wallpaper ngebentang full tanpa kepotong baris/bingkai warna mati
  fullScreenWrapper: { flex: 1, width: '100vw', height: '100vh' },
  
  outerOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.45)', justifyContent: 'center', alignItems: 'center' },
  
  // Lebar dikunci rapi di tengah (430) tapi tinggi DIPAKSA MENTOK 100% atas-bawah monitor laptop!
  appContainerMain: { width: 430, height: '100%', justifyContent: 'space-between', paddingVertical: 14 },

  // GAYA GLASSMORPHISM TRANSPARAN ASLI (KACA)
  glassPane: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)', 
    backdropFilter: 'blur(20px) saturate(160%)',
    webkitBackdropFilter: 'blur(20px) saturate(160%)',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)', 
  },
  
  header: { padding: 20, alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 26, fontWeight: '800', color: '#ffffff', letterSpacing: 0.5 },
  subtitle: { fontSize: 13, color: '#cbd5e1', fontWeight: '500', marginTop: 4 },
  resetButton: { marginTop: 10, backgroundColor: '#ef4444', paddingVertical: 6, paddingHorizontal: 16, borderRadius: 12 },
  resetText: { color: '#fff', fontSize: 11, fontWeight: '700' },

  filterContainer: { flexDirection: 'row', justifyContent: 'center', paddingVertical: 12, marginBottom: 12, paddingHorizontal: 10 },
  filterButton: { paddingVertical: 8, paddingHorizontal: 18, borderRadius: 20, backgroundColor: 'rgba(255, 255, 255, 0.08)', marginHorizontal: 4 },
  filterActive: { backgroundColor: '#2563eb' },
  filterText: { color: '#ffffff', fontWeight: '700', fontSize: 13 },
  textActive: { color: '#fff' },

  card: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, marginBottom: 12 },
  cardSelected: { borderColor: '#2563eb', backgroundColor: 'rgba(37, 99, 235, 0.25)', borderWidth: 2 },
  cardLeft: { flex: 1, paddingRight: 10 },
  serviceName: { fontSize: 16, fontWeight: '800', color: '#ffffff' },
  serviceMeta: { fontSize: 12, color: '#e2e8f0', fontWeight: '600', marginTop: 4 },
  
  // FIXED HARGA: Tetap transparan kaca, warna Hijau Neon tebal (900) dengan efek bayangan agar sangat kontras!
  servicePrice: { 
    fontSize: 16, 
    fontWeight: '900', 
    color: '#4ade80', 
    textShadowColor: 'rgba(0, 0, 0, 0.8)', 
    textShadowOffset: { width: 1, height: 1 }, 
    textShadowRadius: 4 
  },

  footer: { padding: 22, marginBottom: 5 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  footerLabel: { fontSize: 14, color: '#e2e8f0', fontWeight: '600' },
  footerValue: { fontSize: 14, color: '#ffffff', fontWeight: '800' },
  totalLabel: { fontSize: 15, fontWeight: '800', color: '#ffffff' },
  totalPrice: { fontSize: 22, fontWeight: '900', color: '#38bdf8' } 
});