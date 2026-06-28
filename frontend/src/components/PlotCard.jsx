import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../constants/colors';
import { formatPrice, formatSize } from '../utils/formatPrice';
import VerifiedBadge from './VerifiedBadge';

export default function PlotCard({ plot, onPress, onFavorite, isFavorite }) {
  const imageUri = plot.images?.[0] || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400';

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <Image source={{ uri: imageUri }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>{plot.title}</Text>
          {plot.isVerified && <VerifiedBadge />}
        </View>
        <Text style={styles.location} numberOfLines={1}>
          {plot.area}, {plot.city}
        </Text>
        <View style={styles.details}>
          <Text style={styles.price}>{formatPrice(plot.price)}</Text>
          <Text style={styles.size}>{formatSize(plot.size, plot.unit)}</Text>
        </View>
        <View style={styles.footer}>
          <Text style={styles.type}>{plot.propertyType}</Text>
          {onFavorite && (
            <TouchableOpacity onPress={() => onFavorite(plot)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Text style={styles.favorite}>{isFavorite ? '❤️' : '🤍'}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: colors.offWhite,
  },
  content: {
    padding: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    flex: 1,
  },
  location: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
  size: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  type: {
    fontSize: 12,
    color: colors.textLight,
    textTransform: 'capitalize',
    backgroundColor: colors.offWhite,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  favorite: {
    fontSize: 20,
  },
});
