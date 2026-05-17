import { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { COLORS } from '../../constants/colors';
import { COFFEES, BEANS, CATEGORIES } from '../../constants/data';
import { Coffee } from '../../constants/types';
import CoffeeCard from '../../components/CoffeeCard';
import BeansCard from '../../components/BeansCard';
import { useAuth } from '../../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCoffees = COFFEES.filter((c) => {
    const matchCategory = activeCategory === 'All' || c.category === activeCategory;
    const matchSearch =
      !searchQuery ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.roast.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const filteredBeans = BEANS.filter(
    (b) =>
      !searchQuery ||
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.origin && b.origin.toLowerCase().includes(searchQuery.toLowerCase())),
  );

  const renderCoffeeItem = useCallback(
    ({ item }: { item: Coffee }) => <CoffeeCard item={item} />,
    [],
  );

  const renderBeansItem = useCallback(
    ({ item }: { item: Coffee }) => <BeansCard item={item} />,
    [],
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity activeOpacity={0.7}>
              <Ionicons name="grid" size={22} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.avatar}
            onPress={() => router.push('/user/profile')}
            activeOpacity={0.8}
          >
            {user?.avatar ? (
              <Image source={{ uri: user.avatar }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarInitial}>
                  {user?.name?.charAt(0).toUpperCase() ?? 'U'}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Headline */}
        <View style={styles.headlineRow}>
          <Text style={styles.headline}>Find the best{'\n'}coffee for you</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={COLORS.gray} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Find Your Coffee..."
            placeholderTextColor={COLORS.gray}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.gray} />
            </TouchableOpacity>
          )}
        </View>

        {/* Category tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
          style={styles.categoriesScroll}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => setActiveCategory(cat)}
              activeOpacity={0.7}
              style={styles.categoryBtn}
            >
              <Text
                style={[
                  styles.categoryText,
                  activeCategory === cat && styles.categoryTextActive,
                ]}
              >
                {cat}
              </Text>
              {activeCategory === cat && <View style={styles.categoryDot} />}
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Coffee grid */}
        {filteredCoffees.length > 0 ? (
          <FlatList
            data={filteredCoffees}
            renderItem={renderCoffeeItem}
            keyExtractor={(item) => item.id}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.grid}
          />
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="cafe-outline" size={48} color={COLORS.gray} />
            <Text style={styles.emptyText}>No coffees found</Text>
          </View>
        )}

        {/* Beans section */}
        {filteredBeans.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Coffee beans</Text>
            <FlatList
              data={filteredBeans}
              renderItem={renderBeansItem}
              keyExtractor={(item) => item.id}
              numColumns={2}
              scrollEnabled={false}
              columnWrapperStyle={styles.columnWrapper}
              contentContainerStyle={styles.grid}
            />
          </>
        )}

        {/* Bottom padding for tab bar */}
        <View style={{ height: 90 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { paddingTop: 52 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  headerLeft: {},
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  avatarImage: { width: '100%', height: '100%' },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 16,
    color: COLORS.primary,
  },
  headlineRow: { paddingHorizontal: 24, marginBottom: 20 },
  headline: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 28,
    color: COLORS.white,
    lineHeight: 38,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginHorizontal: 24,
    paddingHorizontal: 14,
    height: 50,
    marginBottom: 20,
  },
  searchIcon: { marginRight: 8 },
  searchInput: {
    flex: 1,
    fontFamily: 'Poppins_400Regular',
    fontSize: 14,
    color: COLORS.white,
  },
  categoriesScroll: { marginBottom: 20 },
  categoriesContainer: { paddingHorizontal: 24, gap: 20 },
  categoryBtn: { alignItems: 'center', paddingBottom: 4 },
  categoryText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 14,
    color: COLORS.lightGray,
  },
  categoryTextActive: {
    color: COLORS.primary,
    fontFamily: 'Poppins_600SemiBold',
  },
  categoryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginTop: 4,
  },
  grid: { paddingHorizontal: 16 },
  columnWrapper: { justifyContent: 'space-between', paddingHorizontal: 8 },
  sectionTitle: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 18,
    color: COLORS.white,
    paddingHorizontal: 24,
    marginBottom: 16,
    marginTop: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 12,
  },
  emptyText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 14,
    color: COLORS.gray,
  },
});