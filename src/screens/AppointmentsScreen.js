import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

const C = { primary: '#1a56a0', bg: '#f0f4ff', card: '#fff', muted: '#718096' };

export default function AppointmentsScreen() {
  const [bookings, setBookings] = useState([]);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem('bookings').then(data => {
        setBookings(JSON.parse(data || '[]'));
      });
    }, [])
  );

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.avatar}>{item.doctor.img}</Text>
        <View style={styles.info}>
          <Text style={styles.docName}>{item.doctor.name}</Text>
          <Text style={styles.detail}>
            {new Date(item.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            {'  ·  '}{item.slot}
          </Text>
        </View>
        <View style={styles.typeBadge}>
          <Text style={styles.typeText}>{item.type === 'Video' ? '📹' : '🏥'} {item.type}</Text>
        </View>
      </View>
      <View style={styles.cardFooter}>
        <Text style={styles.hospital}>🏥 {item.doctor.hospital}</Text>
        <Text style={styles.fee}>₹{item.doctor.fee}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>My Appointments</Text>
      </View>
      <FlatList
        data={bookings}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📅</Text>
            <Text style={styles.emptyText}>No appointments yet.</Text>
            <Text style={styles.emptySubText}>Book a doctor to see your appointments here.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: C.bg },
  header:       { backgroundColor: C.primary, padding: 20 },
  title:        { color: '#fff', fontSize: 20, fontWeight: '700' },
  list:         { padding: 14 },
  card:         { backgroundColor: C.card, borderRadius: 14, padding: 14, marginBottom: 10, elevation: 2 },
  cardHeader:   { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar:       { fontSize: 36, marginRight: 10 },
  info:         { flex: 1 },
  docName:      { fontSize: 14, fontWeight: '700', color: '#1a202c' },
  detail:       { fontSize: 12, color: C.muted, marginTop: 3 },
  typeBadge:    { backgroundColor: '#ebf4ff', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  typeText:     { fontSize: 11, fontWeight: '700', color: C.primary },
  cardFooter:   { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#e2e8f0', paddingTop: 8 },
  hospital:     { fontSize: 11, color: C.muted },
  fee:          { fontSize: 13, fontWeight: '700', color: '#276749' },
  empty:        { alignItems: 'center', paddingTop: 80 },
  emptyIcon:    { fontSize: 56, marginBottom: 12 },
  emptyText:    { fontSize: 16, fontWeight: '700', color: '#1a202c' },
  emptySubText: { fontSize: 13, color: C.muted, textAlign: 'center', marginTop: 6 },
});
