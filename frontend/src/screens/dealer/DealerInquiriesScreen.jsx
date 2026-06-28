import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, RefreshControl, TextInput, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { inquiryApi, dealerApi } from '../../api/plot.api';
import Button from '../../components/Button';
import colors from '../../constants/colors';
import { formatDate } from '../../utils/formatPrice';

export default function DealerInquiriesScreen() {
  const [inquiries, setInquiries] = useState([]);
  const [dealerId, setDealerId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [responses, setResponses] = useState({});

  const fetchData = async () => {
    try {
      const dealerRes = await dealerApi.getMyProfile();
      setDealerId(dealerRes.data.id);
      const res = await inquiryApi.getByDealer(dealerRes.data.id);
      setInquiries(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(useCallback(() => { fetchData(); }, []));

  const handleRespond = async (inquiryId) => {
    const response = responses[inquiryId];
    if (!response?.trim()) return Alert.alert('Error', 'Enter a response');
    try {
      await inquiryApi.respond(inquiryId, response);
      Alert.alert('Success', 'Response sent');
      fetchData();
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /></View>;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={inquiries}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchData(); }} colors={[colors.primary]} />}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.plotTitle}>{item.plot?.title}</Text>
            <Text style={styles.buyer}>From: {item.buyer?.name} • {item.buyer?.phone}</Text>
            <Text style={styles.message}>{item.message}</Text>
            <Text style={styles.date}>{formatDate(item.createdAt)}</Text>

            {item.response ? (
              <View style={styles.responseBox}>
                <Text style={styles.responseLabel}>Your Response:</Text>
                <Text style={styles.responseText}>{item.response}</Text>
              </View>
            ) : (
              <>
                <TextInput
                  style={styles.input}
                  placeholder="Type your response..."
                  value={responses[item.id] || ''}
                  onChangeText={(v) => setResponses((prev) => ({ ...prev, [item.id]: v }))}
                  multiline
                />
                <Button title="Send Response" onPress={() => handleRespond(item.id)} />
              </>
            )}
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No inquiries yet</Text>}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { padding: 16 },
  card: { backgroundColor: colors.white, borderRadius: 12, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: colors.border },
  plotTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  buyer: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  message: { fontSize: 15, color: colors.text, marginTop: 10, lineHeight: 22 },
  date: { fontSize: 12, color: colors.textLight, marginTop: 6 },
  responseBox: { backgroundColor: colors.offWhite, padding: 12, borderRadius: 8, marginTop: 12 },
  responseLabel: { fontSize: 12, fontWeight: '600', color: colors.primary },
  responseText: { fontSize: 14, color: colors.text, marginTop: 4 },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 12, marginTop: 12, marginBottom: 10, minHeight: 80, textAlignVertical: 'top' },
  empty: { textAlign: 'center', color: colors.textSecondary, marginTop: 40 },
});
