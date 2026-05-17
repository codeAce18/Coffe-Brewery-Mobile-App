import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/colors';
import { NOTIFICATIONS } from '../../constants/data';
import { Notification } from '../../constants/types';

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>(NOTIFICATIONS);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const ICON_MAP: Record<string, keyof typeof Ionicons.glyphMap> = {
    cafe: 'cafe',
    gift: 'gift',
    'checkmark-circle': 'checkmark-circle',
    star: 'star',
    wallet: 'wallet',
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Notifications</Text>
          {unreadCount > 0 && (
            <Text style={styles.unreadCount}>{unreadCount} unread</Text>
          )}
        </View>
        {unreadCount > 0 && (
          <TouchableOpacity onPress={markAllRead} style={styles.markAllBtn}>
            <Text style={styles.markAllText}>Mark all read</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {notifications.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.card, !item.read && styles.cardUnread]}
            onPress={() => markRead(item.id)}
            activeOpacity={0.8}
          >
            {/* Icon */}
            <View
              style={[
                styles.iconWrapper,
                !item.read && styles.iconWrapperUnread,
              ]}
            >
              <Ionicons
                name={ICON_MAP[item.icon] ?? 'notifications'}
                size={20}
                color={!item.read ? COLORS.primary : COLORS.lightGray}
              />
            </View>

            {/* Content */}
            <View style={styles.content}>
              <View style={styles.titleRow}>
                <Text style={styles.notifTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                {!item.read && <View style={styles.unreadDot} />}
              </View>
              <Text style={styles.notifMessage} numberOfLines={2}>
                {item.message}
              </Text>
              <Text style={styles.notifTime}>{item.time}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 90 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 20,
  },
  headerTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 22,
    color: COLORS.white,
  },
  unreadCount: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 12,
    color: COLORS.primary,
    marginTop: 2,
  },
  markAllBtn: {
    paddingTop: 4,
  },
  markAllText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 13,
    color: COLORS.primary,
  },
  scroll: { paddingHorizontal: 24, paddingTop: 4 },
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    gap: 14,
    alignItems: 'flex-start',
  },
  cardUnread: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.cardAlt,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  iconWrapperUnread: {
    backgroundColor: COLORS.primaryLight,
  },
  content: { flex: 1 },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  notifTitle: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 14,
    color: COLORS.white,
    flex: 1,
    marginRight: 8,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    flexShrink: 0,
  },
  notifMessage: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 12,
    color: COLORS.lightGray,
    lineHeight: 18,
    marginBottom: 6,
  },
  notifTime: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 11,
    color: COLORS.gray,
  },
});