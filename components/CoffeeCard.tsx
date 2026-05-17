import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { COLORS } from '../constants/colors';
import { Coffee } from '../constants/types';
import { useCart } from '../context/CartContext';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

interface CoffeeCardProps {
  item: Coffee;
}

export default function CoffeeCard({ item }: CoffeeCardProps) {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(item, item.prices[0].size, item.prices[0].price);
  };

  const handlePress = () => {
    router.push({
    pathname: '/product/[id]',
    params: { id: item.id },
});
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
      activeOpacity={0.85}
    >
      <View style={styles.imageWrapper}>
        <Image source={item.image} style={styles.image} />
        {/* Rating badge */}
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={10} color={COLORS.primary} />
          <Text style={styles.ratingText}>{item.ratings.toFixed(1)}</Text>
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={1}>{item.ingredients.join(' with ')}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>
            <Text style={styles.dollar}>$ </Text>
            {item.averagePrice.toFixed(2)}
          </Text>
          <TouchableOpacity style={styles.addButton} onPress={handleAdd} activeOpacity={0.8}>
            <Ionicons name="add" size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
  },
  imageWrapper: {
    width: '100%',
    height: CARD_WIDTH,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  ratingBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(12,15,20,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 3,
  },
  ratingText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 11,
    color: COLORS.white,
  },
  info: {
    padding: 12,
  },
  name: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 15,
    color: COLORS.white,
    marginBottom: 2,
  },
  description: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 11,
    color: COLORS.lightGray,
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dollar: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 13,
    color: COLORS.primary,
  },
  price: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 16,
    color: COLORS.white,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});