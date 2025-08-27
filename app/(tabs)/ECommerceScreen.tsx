import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Platform,
  SafeAreaView,
} from 'react-native';

type Product = {
  id: string;
  title: string;
  price: string;
  image: string;
};

const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Herb Flex',
    price: '$200',
    image: 'https://placehold.co/600x600/DCFCE7/14532D?text=Green+Tee',
  },

];

const CATEGORIES = ['All', 'Apparel', 'Shoes', 'Bags', 'Accessories', 'Electronics', 'Home'];

export default function ECommerceScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.brand}>Shoply</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.iconButton}>
              <Text style={styles.iconText}>🔍</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Text style={styles.iconText}>🛒</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchBar}>
          <TextInput
            placeholder="Search products"
            placeholderTextColor="#7A7A7A"
            style={styles.searchInput}
            // Intentionally no onChangeText / no functionality
          />
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {CATEGORIES.map((c, i) => (
            <TouchableOpacity key={c} style={[styles.chip, i === 0 && styles.chipActive]}>
              <Text style={[styles.chipText, i === 0 && styles.chipTextActive]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Product Grid */}
        <FlatList
          data={PRODUCTS}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.gridList}
          renderItem={({ item }) => <ProductCard product={item} />}
        />

        {/* Floating Cart Button */}
        <TouchableOpacity style={styles.fab}>
          <Text style={styles.fabText}>View Cart</Text>
        </TouchableOpacity>

        {/* Bottom Nav (visual only) */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navEmoji}>🏠</Text>
            <Text style={styles.navLabel}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navEmoji}>🗂️</Text>
            <Text style={styles.navLabel}>Categories</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navEmoji}>🛒</Text>
            <Text style={styles.navLabel}>Cart</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navEmoji}>👤</Text>
            <Text style={styles.navLabel}>Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.cardImage} />
      <Text style={styles.cardTitle} numberOfLines={1}>
        {product.title}
      </Text>
      <Text style={styles.cardPrice}>{product.price}</Text>

      <View style={styles.cardActions}>
        <TouchableOpacity style={[styles.btn, styles.btnOutline]}>
          <Text style={[styles.btnText, styles.btnTextDark]}>Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.btnPrimary]}>
          <Text style={styles.btnText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const BG = '#0B1116'; // dark slate
const SURFACE = '#111922';
const TEXT = '#E5E7EB';
const MUTED = '#9CA3AF';
const ACCENT = '#22C55E';
const ACCENT_DARK = '#16A34A';

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG,
  },
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 8 : 0,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    color: TEXT,
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    backgroundColor: SURFACE,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },
  iconText: {
    fontSize: 16,
    color: TEXT,
  },
  searchBar: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  searchInput: {
    backgroundColor: SURFACE,
    color: TEXT,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'web' ? 10 : 12,
    borderWidth: 1,
    borderColor: '#1F2937',
    fontSize: 16,
  },
  chipsRow: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  chip: {
    backgroundColor: SURFACE,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  chipActive: {
    backgroundColor: '#17212B',
    borderColor: ACCENT_DARK,
  },
  chipText: {
    color: MUTED,
    fontSize: 14,
    fontWeight: '600',
  },
  chipTextActive: {
    color: TEXT,
  },
  gridList: {
    paddingHorizontal: 12,
    paddingBottom: 96, // leave space for bottom nav
    gap: 12,
  },
  gridRow: {
    gap: 12,
    marginBottom: 12,
  },
  card: {
    flex: 1,
    backgroundColor: SURFACE,
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
    minWidth: 0, // helps with flex shrink on web
  },
  cardImage: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 10,
    marginBottom: 8,
    backgroundColor: '#0A0F14',
  },
  cardTitle: {
    color: TEXT,
    fontSize: 16,
    fontWeight: '700',
  },
  cardPrice: {
    color: ACCENT,
    marginTop: 2,
    marginBottom: 8,
    fontWeight: '700',
  },
  cardActions: {
    flexDirection: 'row',
    gap: 8,
  },
  btn: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnOutline: {
    backgroundColor: '#0D141C',
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  btnPrimary: {
    backgroundColor: ACCENT,
  },
  btnText: {
    color: '#0B1116',
    fontWeight: '800',
  },
  btnTextDark: {
    color: TEXT,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 76,
    backgroundColor: ACCENT,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 999,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  fabText: {
    color: '#052e16',
    fontWeight: '800',
  },
  bottomNav: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
    backgroundColor: SURFACE,
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
    paddingVertical: 6,
    borderRadius: 10,
  },
  navEmoji: {
    fontSize: 18,
  },
  navLabel: {
    color: MUTED,
    fontSize: 12,
    fontWeight: '700',
  },
});
