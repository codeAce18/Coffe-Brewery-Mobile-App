import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/colors';
import { useCart } from '../../context/CartContext';

type PaymentMethod = 'card' | 'wallet' | 'google' | 'apple' | 'amazon';

const PAYMENT_METHODS = [
  { id: 'wallet' as PaymentMethod, label: 'Wallet', icon: 'wallet', balance: '$ 100.50' },
  { id: 'google' as PaymentMethod, label: 'Google Pay', icon: 'logo-google' },
  { id: 'apple' as PaymentMethod, label: 'Apple Pay', icon: 'logo-apple' },
  { id: 'amazon' as PaymentMethod, label: 'Amazon Pay', icon: 'logo-amazon' },
];

export default function Payment() {
  const { totalPrice, clearCart } = useCart();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePay = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      Alert.alert(
        'Payment Successful! 🎉',
        `Your payment of $${totalPrice.toFixed(2)} was processed successfully. Enjoy your BrewCraft coffee!`,
        [
          {
            text: 'View Order History',
            onPress: () => router.replace('/purchase/order-history'),
          },
          {
            text: 'Go Home',
            onPress: () => router.replace('/(tabs)/home'),
          },
        ],
      );
    }, 1800);
  };

  const methodLabel = {
    card: 'Pay from Credit Card',
    wallet: 'Pay from Wallet',
    google: 'Pay with Google Pay',
    apple: 'Pay with Apple Pay',
    amazon: 'Pay with Amazon Pay',
  }[selectedMethod];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Credit Card */}
        <TouchableOpacity
          style={[styles.cardOption, selectedMethod === 'card' && styles.cardOptionActive]}
          onPress={() => setSelectedMethod('card')}
          activeOpacity={0.85}
        >
          <View style={styles.creditCardInner}>
            {/* Card chip area */}
            <View style={styles.cardTopRow}>
              <View style={styles.chipWrapper}>
                <View style={styles.chip} />
                <View style={styles.chipLines}>
                  {[...Array(4)].map((_, i) => (
                    <View key={i} style={styles.chipLine} />
                  ))}
                </View>
              </View>
              <Text style={styles.visaText}>VISA</Text>
            </View>

            {/* Card number */}
            <Text style={styles.cardNumber}>3897  8923  6745  4638</Text>

            {/* Holder + Expiry */}
            <View style={styles.cardFooter}>
              <View>
                <Text style={styles.cardFieldLabel}>Card Holder Name</Text>
                <Text style={styles.cardFieldValue}>Robert Evans</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.cardFieldLabel}>Expiry Date</Text>
                <Text style={styles.cardFieldValue}>02/30</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* Other payment methods */}
        <View style={styles.methodsList}>
          {PAYMENT_METHODS.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.methodRow,
                selectedMethod === method.id && styles.methodRowActive,
              ]}
              onPress={() => setSelectedMethod(method.id)}
              activeOpacity={0.8}
            >
              <View style={styles.methodLeft}>
                <View style={styles.methodIconWrapper}>
                  <Ionicons
                    name={method.icon as any}
                    size={20}
                    color={selectedMethod === method.id ? COLORS.primary : COLORS.lightGray}
                  />
                </View>
                <Text style={styles.methodLabel}>{method.label}</Text>
              </View>
              {method.balance && (
                <Text style={styles.methodBalance}>{method.balance}</Text>
              )}
              {selectedMethod === method.id && (
                <Ionicons name="checkmark-circle" size={18} color={COLORS.primary} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom bar */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.priceValue}>
            <Text style={styles.priceDollar}>$ </Text>
            {totalPrice.toFixed(2)}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.payBtn, isProcessing && styles.payBtnDisabled]}
          onPress={handlePay}
          disabled={isProcessing}
          activeOpacity={0.85}
        >
          <Text style={styles.payBtnText}>
            {isProcessing ? 'Processing...' : methodLabel}
          </Text>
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
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 20,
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
  scroll: { paddingHorizontal: 24 },

  // Credit card styling
  cardOption: {
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
    marginBottom: 16,
  },
  cardOptionActive: {
    borderColor: COLORS.primary,
  },
  creditCardInner: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 22,
    gap: 16,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chipWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  chip: {
    width: 28,
    height: 22,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    opacity: 0.85,
  },
  chipLines: {
    gap: 3,
  },
  chipLine: {
    width: 16,
    height: 2.5,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
    opacity: 0.5,
  },
  visaText: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 22,
    color: COLORS.white,
    letterSpacing: 1,
    fontStyle: 'italic',
  },
  cardNumber: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 16,
    color: COLORS.white,
    letterSpacing: 2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardFieldLabel: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 10,
    color: COLORS.lightGray,
    marginBottom: 2,
  },
  cardFieldValue: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 14,
    color: COLORS.white,
  },

  // Other methods
  methodsList: { gap: 12 },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  methodRowActive: {
    borderColor: COLORS.primary,
  },
  methodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  methodIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.cardAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodLabel: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 15,
    color: COLORS.white,
  },
  methodBalance: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 14,
    color: COLORS.primary,
    marginRight: 8,
  },

  // Bottom
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 36,
    paddingTop: 16,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.card,
  },
  priceLabel: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 12,
    color: COLORS.lightGray,
  },
  priceValue: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 22,
    color: COLORS.white,
  },
  priceDollar: { color: COLORS.primary, fontSize: 14 },
  payBtn: {
    flex: 1,
    marginLeft: 24,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payBtnDisabled: { opacity: 0.6 },
  payBtnText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 15,
    color: COLORS.white,
  },
});