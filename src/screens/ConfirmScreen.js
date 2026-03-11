import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  SafeAreaView, Animated,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const C = { primary: '#1a56a0', bg: '#f0f4ff', card: '#fff' };

export default function ConfirmScreen({ route, navigation }) {
  const { doctor, date, slot, type } = route.params;
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 5 }).start();
    saveBooking();
  }, []);

  const saveBooking = async () => {
    try {
      const existing = JSON.parse(await AsyncStorage.getItem('bookings') || '[]');
      const booking  = { id: Date.now(), doctor, date, slot, type, createdAt: new Date().toISOString() };
      await AsyncStorage.setItem('bookings', JSON.stringify([booking, ...existing]));
    } catch {}
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Animated.View style={[styles.checkCircle, { transform: [{ scale }] }]}>
          <Text style={styles.checkIcon}>✓</Text>
        </Animated.View>

        <Text style={styles.heading}>Booking Confirmed!</Text>
        <Text style={styles.sub}>Your appointment has been booked successfully.</Text>

        <View style={styles.card}>
          <Row label="Doctor"  value={doctor.name} />
          <Row label="Date"    value={new Date(date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })} />
          <Row label="Time"    value={slot} />
          <Row label="Type"    value={`${type} Consultation`} />
          <Row label="Fee"     value={`₹${doctor.fee}`} last />
        </View>

        <View style={styles.btnRow}>
          <TouchableOpacity
            style={styles.homeBtn}
            onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Main' }] })}
          >
            <Text style={styles.homeBtnText}>Go to Home</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.apptBtn}
            onPress={() => { navigation.reset({ index: 0, routes: [{ name: 'Main' }] }); }}
          >
            <Text style={styles.apptBtnText}>My Appointments</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

function Row({ label, value, last }) {
  return (
    <View style={[styles.row, !last && styles.rowBorder]}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: C.bg },
  container:   { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  checkCircle: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#38a169', alignItems: 'center', justifyContent: 'center', marginBottom: 20, elevation: 8 },
  checkIcon:   { color: '#fff', fontSize: 44, fontWeight: '700' },
  heading:     { fontSize: 24, fontWeight: '700', color: '#1a202c', marginBottom: 8 },
  sub:         { fontSize: 14, color: '#718096', textAlign: 'center', marginBottom: 28 },
  card:        { backgroundColor: C.card, borderRadius: 16, padding: 20, width: '100%', elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, marginBottom: 28 },
  row:         { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 },
  rowBorder:   { borderBottomWidth: 1, borderBottomColor: '#e2e8f0' },
  rowLabel:    { fontSize: 13, color: '#718096' },
  rowValue:    { fontSize: 13, fontWeight: '700', color: '#1a202c', maxWidth: '60%', textAlign: 'right' },
  btnRow:      { width: '100%', gap: 10 },
  homeBtn:     { backgroundColor: C.primary, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  homeBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  apptBtn:     { backgroundColor: '#ebf4ff', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  apptBtnText: { color: C.primary, fontSize: 15, fontWeight: '700' },
});
