import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useCart } from '../../context/CartContext';
import { COLORS } from '../../constants/colors';
import { CartItem } from '../../constants/types';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();

  const handlePay = () => {
    if (cart.length === 0) return;
    router.push('/purchase/payment');
  };

  const renderItem = (item: CartItem) => (
    <View key={`${item.id}-${item.selectedSize}`} style={styles.card}>
      <Image source={item.image} style={styles.itemImage} />
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemSub}>
          {item.ingredients?.join(' with ') ?? item.roast}
        </Text>
        {item.type === 'coffee' ? (
          <View style={styles.roastBadge}>
            <Text style={styles.roastText}>{item.roast}</Text>
          </View>
        ) : null}

        {/* Size + price + quantity row */}
        <View style={styles.sizeRow}>
          <View style={styles.sizeBadge}>
            <Text style={styles.sizeText}>{item.selectedSize}</Text>
          </View>
          <Text style={styles.itemPrice}>$ {item.selectedPrice.toFixed(2)}</Text>
          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => updateQuantity(item.id, item.selectedSize, -1)}
            >
              <Ionicons name="remove" size={16} color={COLORS.white} />
            </TouchableOpacity>
            <Text style={styles.qtyText}>{item.quantity}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => updateQuantity(item.id, item.selectedSize, 1)}
            >
              <Ionicons name="add" size={16} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  if (cart.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="bag-outline" size={72} color={COLORS.gray} />
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySubtitle}>
          Discover our premium coffees and add them to your cart
        </Text>
        <TouchableOpacity
          style={styles.shopBtn}
          onPress={() => router.push('/(tabs)/home')}
          activeOpacity={0.85}
        >
          <Text style={styles.shopBtnText}>Browse Coffee</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Cart</Text>
        <TouchableOpacity
          onPress={() =>
            Alert.alert('Clear Cart', 'Remove all items from cart?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Clear', style: 'destructive', onPress: clearCart },
            ])
          }
        >
          <Text style={styles.clearText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {cart.map(renderItem)}
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Price</Text>
          <Text style={styles.totalValue}>$ {totalPrice.toFixed(2)}</Text>
        </View>
        <TouchableOpacity style={styles.payBtn} onPress={handlePay} activeOpacity={0.85}>
          <Text style={styles.payBtnText}>Pay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 16,
  },
  headerTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 22,
    color: COLORS.white,
  },
  clearText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 13,
    color: COLORS.danger,
  },
  scroll: { paddingHorizontal: 24, paddingTop: 8 },
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 14,
    marginBottom: 14,
    gap: 14,
    alignItems: 'flex-start',
  },
  itemImage: {
    width: 90,
    height: 90,
    borderRadius: 14,
    resizeMode: 'cover',
  },
  itemInfo: { flex: 1 },
  itemName: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 15,
    color: COLORS.white,
    marginBottom: 2,
  },
  itemSub: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 11,
    color: COLORS.lightGray,
    marginBottom: 6,
  },
  roastBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.cardAlt,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 8,
  },
  roastText: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 10,
    color: COLORS.lightGray,
  },
  sizeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  sizeBadge: {
    backgroundColor: COLORS.cardAlt,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  sizeText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 12,
    color: COLORS.white,
  },
  itemPrice: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 14,
    color: COLORS.white,
    flex: 1,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qtyBtn: {
    backgroundColor: COLORS.primary,
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 14,
    color: COLORS.white,
    minWidth: 20,
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.background,
    paddingHorizontal: 24,
    paddingBottom: 36,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.card,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  totalLabel: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 13,
    color: COLORS.lightGray,
  },
  totalValue: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 22,
    color: COLORS.white,
  },
  payBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payBtnText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 16,
    color: COLORS.white,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 12,
  },
  emptyTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 22,
    color: COLORS.white,
    marginTop: 16,
  },
  emptySubtitle: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 14,
    color: COLORS.lightGray,
    textAlign: 'center',
    lineHeight: 22,
  },
  shopBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingHorizontal: 32,
    paddingVertical: 14,
    marginTop: 8,
  },
  shopBtnText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 15,
    color: COLORS.white,
  },
});