import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Share,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/colors';
import { MOCK_ORDERS } from '../../constants/data';
import { Order, CartItem } from '../../constants/types';

export default function OrderHistory() {
  const handleDownload = async (order: Order) => {
    try {
      const lines = order.items.map(
        (item) =>
          `${item.name} (${item.selectedSize}) × ${item.quantity} — $${(item.selectedPrice * item.quantity).toFixed(2)}`,
      );
      const receiptText = [
        `BrewCraft Order Receipt`,
        `Order Date: ${order.date}`,
        `──────────────────────`,
        ...lines,
        `──────────────────────`,
        `Total: $${order.total.toFixed(2)}`,
      ].join('\n');

      await Share.share({ message: receiptText, title: 'BrewCraft Receipt' });
    } catch {
      Alert.alert('Export Failed', 'Could not export receipt.');
    }
  };

  const renderOrderItem = (item: CartItem) => (
    <View key={`${item.id}-${item.selectedSize}`} style={styles.orderItem}>
      <View style={styles.orderItemLeft}>
        <View style={styles.sizeBadge}>
          <Text style={styles.sizeText}>{item.selectedSize}</Text>
        </View>
        <Text style={styles.itemPrice}>$ {item.selectedPrice.toFixed(2)}</Text>
        <Text style={styles.itemMult}>× {item.quantity}</Text>
        <Text style={styles.itemSubtotal}>
          {(item.selectedPrice * item.quantity).toFixed(2)}
        </Text>
      </View>
    </View>
  );

  const renderOrder = (order: Order) => (
    <View key={order.id} style={styles.orderCard}>
      {/* Order header */}
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderDateLabel}>Order Date</Text>
          <Text style={styles.orderDate}>{order.date}</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalValue}>$ {order.total.toFixed(2)}</Text>
        </View>
      </View>

      {/* Items */}
      {order.items.map((item) => (
        <View key={`${item.id}-${item.selectedSize}`} style={styles.itemSection}>
          {/* Item row */}
          <View style={styles.itemRow}>
            <Image source={item.image} style={styles.itemImage} />
            <View style={styles.itemMeta}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemSub}>
                {item.type === 'coffee'
                  ? item.ingredients?.join(' with ')
                  : `From ${item.origin ?? 'Africa'}`}
              </Text>
              <Text style={styles.itemTotal}>$ {(item.selectedPrice * item.quantity).toFixed(2)}</Text>
            </View>
          </View>

          {/* Price breakdown */}
          {item.prices.slice(0, item.type === 'coffee' ? 3 : 3).map((p, idx) => (
            <View key={p.size} style={styles.priceRow}>
              <View style={styles.sizePill}>
                <Text style={styles.sizePillText}>{p.size}</Text>
              </View>
              <Text style={styles.priceCell}>$ {p.price.toFixed(2)}</Text>
              <Text style={styles.multCell}>× {item.quantity}</Text>
              <Text style={styles.subtotalCell}>
                {(p.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>
      ))}

      {/* Download / Share button */}
      <TouchableOpacity
        style={styles.downloadBtn}
        onPress={() => handleDownload(order)}
        activeOpacity={0.85}
      >
        <Text style={styles.downloadBtnText}>Download</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order History</Text>
        <View style={styles.avatarPlaceholder}>
          <Ionicons name="person" size={18} color={COLORS.lightGray} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {MOCK_ORDERS.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="receipt-outline" size={64} color={COLORS.gray} />
            <Text style={styles.emptyTitle}>No orders yet</Text>
            <Text style={styles.emptySubtitle}>
              Your order history will appear here
            </Text>
          </View>
        ) : (
          MOCK_ORDERS.map(renderOrder)
        )}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 20,
    color: COLORS.white,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { paddingHorizontal: 20, paddingTop: 8 },
  orderCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    gap: 14,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  orderDateLabel: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 11,
    color: COLORS.lightGray,
  },
  orderDate: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 13,
    color: COLORS.white,
    marginTop: 2,
  },
  totalLabel: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 11,
    color: COLORS.lightGray,
    textAlign: 'right',
  },
  totalValue: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 16,
    color: COLORS.primary,
    marginTop: 2,
  },
  itemSection: {
    backgroundColor: COLORS.cardAlt,
    borderRadius: 14,
    padding: 12,
    gap: 10,
  },
  itemRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  itemImage: {
    width: 56,
    height: 56,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  itemMeta: { flex: 1 },
  itemName: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 14,
    color: COLORS.white,
    marginBottom: 2,
  },
  itemSub: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 11,
    color: COLORS.lightGray,
  },
  itemTotal: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 14,
    color: COLORS.white,
    marginTop: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sizePill: {
    backgroundColor: COLORS.card,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    minWidth: 40,
    alignItems: 'center',
  },
  sizePillText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 11,
    color: COLORS.white,
  },
  priceCell: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 12,
    color: COLORS.lightGray,
    minWidth: 54,
  },
  multCell: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 12,
    color: COLORS.lightGray,
    flex: 1,
  },
  subtotalCell: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 13,
    color: COLORS.white,
  },
  itemPrice: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 13,
    color: COLORS.white,
  },
  itemMult: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 12,
    color: COLORS.lightGray,
  },
  itemSubtotal: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 13,
    color: COLORS.white,
  },
  orderItem: { marginBottom: 4 },
  orderItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sizeBadge: {
    backgroundColor: COLORS.cardAlt,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  sizeText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 11,
    color: COLORS.white,
  },
  downloadBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  downloadBtnText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 15,
    color: COLORS.white,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 80,
    gap: 12,
  },
  emptyTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 20,
    color: COLORS.white,
  },
  emptySubtitle: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 13,
    color: COLORS.lightGray,
  },
});