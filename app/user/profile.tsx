import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  TextInput,
  Modal,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useCart } from '../../context/CartContext';
import { COLORS } from '../../constants/colors';

interface MenuRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  danger?: boolean;
  value?: string;
}

function MenuRow({ icon, label, onPress, danger, value }: MenuRowProps) {
  return (
    <TouchableOpacity style={styles.menuRow} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.menuIconWrapper, danger && styles.menuIconDanger]}>
        <Ionicons name={icon} size={18} color={danger ? COLORS.danger : COLORS.primary} />
      </View>
      <Text style={[styles.menuLabel, danger && styles.menuLabelDanger]}>{label}</Text>
      <View style={styles.menuRight}>
        {value && <Text style={styles.menuValue}>{value}</Text>}
        <Ionicons
          name="chevron-forward"
          size={16}
          color={danger ? COLORS.danger : COLORS.gray}
        />
      </View>
    </TouchableOpacity>
  );
}

export default function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const { favorites } = useFavorites();
  const { totalItems } = useCart();

  const [editModal, setEditModal] = useState(false);
  const [editName, setEditName] = useState(user?.name ?? '');
  const [editPhone, setEditPhone] = useState(user?.phone ?? '');
  const [saving, setSaving] = useState(false);

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  const handleSaveProfile = async () => {
    if (!editName.trim()) {
      Alert.alert('Error', 'Name cannot be empty.');
      return;
    }
    setSaving(true);
    await updateProfile({ name: editName.trim(), phone: editPhone.trim() });
    setSaving(false);
    setEditModal(false);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity
          style={styles.editIconBtn}
          onPress={() => setEditModal(true)}
        >
          <Ionicons name="create-outline" size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Avatar + Name */}
        <View style={styles.profileSection}>
          <View style={styles.avatarWrapper}>
            {user?.avatar ? (
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarFallback}>
                <Text style={styles.avatarInitial}>
                  {user?.name?.charAt(0).toUpperCase() ?? 'U'}
                </Text>
              </View>
            )}
            <TouchableOpacity style={styles.cameraBtn}>
              <Ionicons name="camera" size={14} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          <Text style={styles.profileName}>{user?.name ?? 'Coffee Lover'}</Text>
          <Text style={styles.profileEmail}>{user?.email ?? ''}</Text>
          {user?.phone ? (
            <Text style={styles.profilePhone}>{user.phone}</Text>
          ) : null}
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{favorites.length}</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={styles.statValue}>2</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{totalItems}</Text>
            <Text style={styles.statLabel}>In Cart</Text>
          </View>
        </View>

        {/* Menu sections */}
        <Text style={styles.sectionHeader}>Account</Text>
        <View style={styles.menuCard}>
          <MenuRow
            icon="person-outline"
            label="Edit Profile"
            onPress={() => setEditModal(true)}
          />
          <View style={styles.menuDivider} />
          <MenuRow
            icon="lock-closed-outline"
            label="Change Password"
            onPress={() => Alert.alert('Coming Soon', 'Password change will be available soon.')}
          />
          <View style={styles.menuDivider} />
          <MenuRow
            icon="location-outline"
            label="Delivery Addresses"
            onPress={() => Alert.alert('Coming Soon', 'Address management coming soon.')}
          />
        </View>

        <Text style={styles.sectionHeader}>Orders</Text>
        <View style={styles.menuCard}>
          <MenuRow
            icon="receipt-outline"
            label="Order History"
            onPress={() => router.push('/purchase/order-history')}
          />
          <View style={styles.menuDivider} />
          <MenuRow
            icon="card-outline"
            label="Payment Methods"
            onPress={() => router.push('/purchase/payment')}
          />
        </View>

        <Text style={styles.sectionHeader}>Preferences</Text>
        <View style={styles.menuCard}>
          <MenuRow
            icon="notifications-outline"
            label="Notifications"
            onPress={() => router.push('/(tabs)/notifications')}
          />
          <View style={styles.menuDivider} />
          <MenuRow
            icon="heart-outline"
            label="My Favorites"
            value={`${favorites.length} items`}
            onPress={() => router.push('/(tabs)/favorites')}
          />
          <View style={styles.menuDivider} />
          <MenuRow
            icon="moon-outline"
            label="Dark Mode"
            onPress={() => Alert.alert('Dark Mode', 'App is already in dark mode!')}
          />
        </View>

        <Text style={styles.sectionHeader}>Support</Text>
        <View style={styles.menuCard}>
          <MenuRow
            icon="help-circle-outline"
            label="Help & Support"
            onPress={() => Alert.alert('Support', 'Email us at support@brewcraft.app')}
          />
          <View style={styles.menuDivider} />
          <MenuRow
            icon="document-text-outline"
            label="Terms of Service"
            onPress={() => Alert.alert('Terms', 'Terms of service will open soon.')}
          />
          <View style={styles.menuDivider} />
          <MenuRow
            icon="shield-checkmark-outline"
            label="Privacy Policy"
            onPress={() => Alert.alert('Privacy', 'Privacy policy will open soon.')}
          />
        </View>

        <View style={styles.menuCard}>
          <MenuRow
            icon="log-out-outline"
            label="Sign Out"
            onPress={handleLogout}
            danger
          />
        </View>

        <Text style={styles.version}>BrewCraft v1.0.0</Text>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={editModal}
        transparent
        animationType="slide"
        onRequestClose={() => setEditModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Edit Profile</Text>

            <Text style={styles.inputLabel}>Full Name</Text>
            <TextInput
              style={styles.modalInput}
              value={editName}
              onChangeText={setEditName}
              placeholder="Enter your name"
              placeholderTextColor={COLORS.gray}
            />

            <Text style={styles.inputLabel}>Phone Number</Text>
            <TextInput
              style={styles.modalInput}
              value={editPhone}
              onChangeText={setEditPhone}
              placeholder="+1 234 567 890"
              placeholderTextColor={COLORS.gray}
              keyboardType="phone-pad"
            />

            <View style={styles.modalBtns}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setEditModal(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalSaveBtn, saving && { opacity: 0.6 }]}
                onPress={handleSaveProfile}
                disabled={saving}
              >
                <Text style={styles.modalSaveText}>{saving ? 'Saving...' : 'Save'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  editIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { paddingHorizontal: 20 },
  profileSection: { alignItems: 'center', paddingVertical: 24 },
  avatarWrapper: { position: 'relative', marginBottom: 14 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  avatarFallback: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  avatarInitial: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 36,
    color: COLORS.primary,
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    backgroundColor: COLORS.primary,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.background,
  },
  profileName: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 22,
    color: COLORS.white,
    marginBottom: 4,
  },
  profileEmail: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 13,
    color: COLORS.lightGray,
  },
  profilePhone: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 13,
    color: COLORS.lightGray,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
    alignItems: 'center',
  },
  statCard: { flex: 1, alignItems: 'center' },
  statValue: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 22,
    color: COLORS.primary,
    marginBottom: 2,
  },
  statLabel: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 11,
    color: COLORS.lightGray,
  },
  statDivider: { width: 1, height: 36, backgroundColor: COLORS.cardAlt },
  sectionHeader: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 13,
    color: COLORS.lightGray,
    marginBottom: 10,
    marginLeft: 4,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  menuCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    marginBottom: 20,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 14,
  },
  menuIconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIconDanger: { backgroundColor: 'rgba(220,53,53,0.15)' },
  menuLabel: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 14,
    color: COLORS.white,
    flex: 1,
  },
  menuLabelDanger: { color: COLORS.danger },
  menuRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  menuValue: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 12,
    color: COLORS.lightGray,
  },
  menuDivider: { height: 1, backgroundColor: COLORS.cardAlt, marginLeft: 68 },
  version: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'center',
    marginBottom: 8,
  },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    paddingBottom: 40,
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.gray,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 20,
    color: COLORS.white,
    marginBottom: 20,
  },
  inputLabel: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 13,
    color: COLORS.lightGray,
    marginBottom: 8,
  },
  modalInput: {
    backgroundColor: COLORS.cardAlt,
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 52,
    fontFamily: 'Poppins_400Regular',
    fontSize: 14,
    color: COLORS.white,
    marginBottom: 16,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  modalBtns: { flexDirection: 'row', gap: 12, marginTop: 8 },
  modalCancelBtn: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.cardAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 15,
    color: COLORS.lightGray,
  },
  modalSaveBtn: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalSaveText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 15,
    color: COLORS.white,
  },
});