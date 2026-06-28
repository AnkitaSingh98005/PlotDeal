import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../../constants/colors';
import { APP_NAME } from '../../constants/appConfig';

const ROLES = [
  { key: 'buyer', title: 'Buyer', icon: '🔍', desc: 'Search plots, save favorites, post requirements' },
  { key: 'dealer', title: 'Dealer', icon: '🏢', desc: 'List properties, manage inquiries' },
  { key: 'admin', title: 'Admin', icon: '⚙️', desc: 'Approve listings, verify dealers' },
];

export default function RoleSelectionScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>{APP_NAME}</Text>
      <Text style={styles.subheader}>Choose how you want to continue</Text>

      {ROLES.map((role) => (
        <TouchableOpacity
          key={role.key}
          style={styles.card}
          onPress={() => navigation.navigate('Login', { role: role.key })}
          activeOpacity={0.85}
        >
          <Text style={styles.icon}>{role.icon}</Text>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{role.title}</Text>
            <Text style={styles.cardDesc}>{role.desc}</Text>
          </View>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity onPress={() => navigation.navigate('Register', { role: 'buyer' })} style={styles.registerLink}>
        <Text style={styles.registerText}>New here? <Text style={styles.registerBold}>Create an account</Text></Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 24,
    paddingTop: 60,
  },
  header: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.primary,
    textAlign: 'center',
  },
  subheader: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
    marginTop: 8,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  icon: { fontSize: 32, marginRight: 14 },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  cardDesc: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  arrow: { fontSize: 20, color: colors.primary },
  registerLink: { marginTop: 24, alignItems: 'center' },
  registerText: { color: colors.textSecondary, fontSize: 15 },
  registerBold: { color: colors.primary, fontWeight: '700' },
});
