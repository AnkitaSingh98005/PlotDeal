import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../constants/colors';

export default function VerifiedBadge({ size = 'small' }) {
  return (
    <View style={[styles.badge, size === 'large' && styles.badgeLarge]}>
      <Text style={[styles.text, size === 'large' && styles.textLarge]}>✓ Verified</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  badgeLarge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  text: {
    color: colors.primaryDark,
    fontSize: 11,
    fontWeight: '700',
  },
  textLarge: {
    fontSize: 13,
  },
});
