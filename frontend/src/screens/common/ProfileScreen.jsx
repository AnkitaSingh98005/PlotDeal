import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/Button';
import colors from '../../constants/colors';

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{user?.name?.charAt(0)?.toUpperCase()}</Text>
      </View>
      <Text style={styles.name}>{user?.name}</Text>
      <Text style={styles.email}>{user?.email}</Text>
      <Text style={styles.role}>{user?.role?.toUpperCase()}</Text>

      <View style={styles.infoCard}>
        <InfoRow label="Phone" value={user?.phone} />
        <InfoRow label="Verified" value={user?.isVerified ? 'Yes' : 'No'} />
        <InfoRow label="Member Since" value={new Date(user?.createdAt).toLocaleDateString('en-IN')} />
      </View>

      <Button title="Logout" variant="outline" onPress={logout} style={styles.logoutBtn} />
    </View>
  );
}

function InfoRow({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24, alignItems: 'center' },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  avatarText: { fontSize: 32, fontWeight: '700', color: colors.white },
  name: { fontSize: 24, fontWeight: '700', color: colors.text, marginTop: 16 },
  email: { fontSize: 15, color: colors.textSecondary, marginTop: 4 },
  role: { fontSize: 12, fontWeight: '700', color: colors.primary, backgroundColor: colors.accent, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, marginTop: 8, overflow: 'hidden' },
  infoCard: { width: '100%', backgroundColor: colors.white, borderRadius: 14, padding: 18, marginTop: 28, borderWidth: 1, borderColor: colors.border },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
  label: { fontSize: 14, color: colors.textSecondary },
  value: { fontSize: 14, fontWeight: '600', color: colors.text },
  logoutBtn: { marginTop: 32, width: '100%' },
});
