import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { plotApi, favoriteApi, inquiryApi } from '../../api/plot.api';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/Button';
import Input from '../../components/Input';
import VerifiedBadge from '../../components/VerifiedBadge';
import colors from '../../constants/colors';
import { formatPrice, formatSize } from '../../utils/formatPrice';

export default function PlotDetailsScreen({ route }) {
  const { plotId } = route.params;
  const { user } = useAuth();
  const [plot, setPlot] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const [plotRes, favRes] = await Promise.all([
          plotApi.getPlotById(plotId),
          favoriteApi.getByUser(user.id),
        ]);
        setPlot(plotRes.data);
        setIsFavorite(favRes.data.some((f) => f.plotId === plotId));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [plotId]);

  const toggleFavorite = async () => {
    try {
      if (isFavorite) {
        await favoriteApi.remove(plotId);
      } else {
        await favoriteApi.add(plotId);
      }
      setIsFavorite(!isFavorite);
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  const sendInquiry = async () => {
    if (!message.trim()) return Alert.alert('Error', 'Please enter a message');
    setSubmitting(true);
    try {
      await inquiryApi.create({ plotId, message });
      Alert.alert('Success', 'Your inquiry has been sent to the dealer');
      setMessage('');
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /></View>;
  }

  if (error || !plot) {
    return <View style={styles.center}><Text style={styles.error}>{error || 'Plot not found'}</Text></View>;
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: plot.images?.[0] }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{plot.title}</Text>
          {plot.isVerified && <VerifiedBadge size="large" />}
        </View>
        <Text style={styles.price}>{formatPrice(plot.price)}</Text>
        <Text style={styles.location}>📍 {plot.address}</Text>

        <View style={styles.grid}>
          <InfoItem label="Size" value={formatSize(plot.size, plot.unit)} />
          <InfoItem label="Facing" value={plot.facing} />
          <InfoItem label="Road Width" value={`${plot.roadWidth} ft`} />
          <InfoItem label="Type" value={plot.propertyType} />
          <InfoItem label="Ownership" value={plot.ownershipType} />
          <InfoItem label="Landmark" value={plot.landmark || '—'} />
        </View>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{plot.description}</Text>

        {plot.documentsAvailable?.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Documents</Text>
            <Text style={styles.description}>{plot.documentsAvailable.join(', ')}</Text>
          </>
        )}

        <Button title={isFavorite ? 'Remove from Favorites' : 'Save to Favorites'} variant="outline" onPress={toggleFavorite} style={styles.btn} />

        <Text style={styles.sectionTitle}>Contact Dealer</Text>
        <Input label="Your Message" value={message} onChangeText={setMessage} placeholder="I'm interested in this plot..." multiline />
        <Button title="Send Inquiry" onPress={sendInquiry} loading={submitting} />
      </View>
    </ScrollView>
  );
}

function InfoItem({ label, value }) {
  return (
    <View style={styles.infoItem}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: { width: '100%', height: 240, backgroundColor: colors.offWhite },
  content: { padding: 20 },
  header: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 },
  title: { fontSize: 22, fontWeight: '700', color: colors.text, flex: 1 },
  price: { fontSize: 26, fontWeight: '800', color: colors.primary, marginTop: 8 },
  location: { fontSize: 14, color: colors.textSecondary, marginTop: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 20, gap: 12 },
  infoItem: { width: '47%', backgroundColor: colors.offWhite, padding: 12, borderRadius: 10 },
  infoLabel: { fontSize: 12, color: colors.textLight },
  infoValue: { fontSize: 14, fontWeight: '600', color: colors.text, marginTop: 4, textTransform: 'capitalize' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginTop: 24, marginBottom: 8 },
  description: { fontSize: 15, color: colors.textSecondary, lineHeight: 22 },
  btn: { marginTop: 16 },
  error: { color: colors.error, fontSize: 16 },
});
