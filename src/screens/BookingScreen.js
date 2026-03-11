import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  SafeAreaView, ActivityIndicator,
} from 'react-native';
import { fetchSlots, SPECIALTIES } from '../api/mockData';

const C = { primary: '#1a56a0', bg: '#f0f4ff', card: '#fff', border: '#e2e8f0', muted: '#718096' };

function getNext7Days() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      key: d.toISOString().split('T')[0],
      day: d.toLocaleDateString('en-IN', { weekday: 'short' }),
      date: d.getDate(),
    };
  });
}

export default function BookingScreen({ route, navigation }) {
  const { doctor } = route.params;
  const days = getNext7Days();

  const [selectedDay,  setSelectedDay]  = useState(days[0].key);
  const [slots,        setSlots]        = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [type,         setType]         = useState('Video'); // Video | Clinic

  useEffect(() => {
    setLoading(true);
    setSelectedSlot(null);
    fetchSlots(doctor.id, selectedDay).then(data => {
      setSlots(data);
      setLoading(false);
    });
  }, [selectedDay]);

  const handleConfirm = () => {
    if (!selectedSlot) return;
    navigation.navigate('Confirm', {
      doctor, date: selectedDay, slot: selectedSlot, type,
    });
  };

  const spec = SPECIALTIES.find(s => s.id === doctor.specialty);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700' }}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Book Appointment</Text>
          <View style={{ width: 36 }} />
        </View>

        {/* Doctor Card */}
        <View style={styles.docCard}>
          <Text style={styles.avatar}>{doctor.img}</Text>
          <View style={styles.docInfo}>
            <Text style={styles.docName}>{doctor.name}</Text>
            <Text style={styles.docSpec}>{spec?.label} · {doctor.experience} yrs exp</Text>
            <Text style={styles.hospital}>🏥 {doctor.hospital}</Text>
          </View>
          <View>
            <Text style={styles.rating}>⭐ {doctor.rating}</Text>
            <Text style={styles.fee}>₹{doctor.fee}</Text>
          </View>
        </View>

        {/* Consult Type */}
        <Text style={styles.sectionLabel}>Consultation Type</Text>
        <View style={styles.typeRow}>
          {['Video', 'Clinic'].map(t => (
            <TouchableOpacity
              key={t}
              style={[styles.typeBtn, type === t && styles.typeBtnActive]}
              onPress={() => setType(t)}
            >
              <Text style={{ fontSize: 18 }}>{t === 'Video' ? '📹' : '🏥'}</Text>
              <Text style={[styles.typeText, type === t && styles.typeTextActive]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Date Picker */}
        <Text style={styles.sectionLabel}>Select Date</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateRow}>
          {days.map(d => (
            <TouchableOpacity
              key={d.key}
              style={[styles.dayChip, selectedDay === d.key && styles.dayChipActive]}
              onPress={() => setSelectedDay(d.key)}
            >
              <Text style={[styles.dayText, selectedDay === d.key && { color: '#fff' }]}>{d.day}</Text>
              <Text style={[styles.dateNum, selectedDay === d.key && { color: '#fff' }]}>{d.date}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Time Slots */}
        <Text style={styles.sectionLabel}>Available Slots</Text>
        {loading ? (
          <ActivityIndicator color={C.primary} style={{ margin: 20 }} />
        ) : (
          <View style={styles.slotsGrid}>
            {slots.map(({ slot, booked }) => (
              <TouchableOpacity
                key={slot}
                disabled={booked}
                style={[
                  styles.slotChip,
                  booked && styles.slotBooked,
                  selectedSlot === slot && styles.slotSelected,
                ]}
                onPress={() => setSelectedSlot(slot)}
              >
                <Text style={[
                  styles.slotText,
                  booked && styles.slotTextBooked,
                  selectedSlot === slot && { color: '#fff' },
                ]}>
                  {slot}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Confirm Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.confirmBtn, !selectedSlot && styles.confirmDisabled]}
          onPress={handleConfirm}
          disabled={!selectedSlot}
        >
          <Text style={styles.confirmText}>
            {selectedSlot ? `Confirm – ${selectedSlot}` : 'Select a time slot'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: C.bg },
  header:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: C.primary, padding: 16 },
  backBtn:       { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  title:         { color: '#fff', fontSize: 17, fontWeight: '700' },
  docCard:       { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, margin: 14, borderRadius: 14, padding: 14, elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6 },
  avatar:        { fontSize: 40, marginRight: 12 },
  docInfo:       { flex: 1 },
  docName:       { fontSize: 14, fontWeight: '700', color: '#1a202c' },
  docSpec:       { fontSize: 12, color: C.primary, marginTop: 2 },
  hospital:      { fontSize: 11, color: C.muted, marginTop: 3 },
  rating:        { fontSize: 12, fontWeight: '700', textAlign: 'right' },
  fee:           { fontSize: 14, fontWeight: '700', color: '#276749', textAlign: 'right' },
  sectionLabel:  { fontSize: 14, fontWeight: '700', color: '#1a202c', marginHorizontal: 16, marginTop: 14, marginBottom: 8 },
  typeRow:       { flexDirection: 'row', marginHorizontal: 16, gap: 10 },
  typeBtn:       { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: C.card, borderWidth: 2, borderColor: C.border, borderRadius: 12, paddingVertical: 12 },
  typeBtnActive: { borderColor: C.primary, backgroundColor: '#ebf4ff' },
  typeText:      { fontSize: 14, fontWeight: '600', color: C.muted },
  typeTextActive:{ color: C.primary },
  dateRow:       { paddingHorizontal: 16, marginBottom: 4 },
  dayChip:       { alignItems: 'center', backgroundColor: C.card, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, marginRight: 8, borderWidth: 1.5, borderColor: C.border, minWidth: 56 },
  dayChipActive: { backgroundColor: C.primary, borderColor: C.primary },
  dayText:       { fontSize: 11, fontWeight: '600', color: C.muted },
  dateNum:       { fontSize: 16, fontWeight: '700', color: '#1a202c', marginTop: 2 },
  slotsGrid:     { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 8 },
  slotChip:      { borderWidth: 1.5, borderColor: C.primary, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 10 },
  slotSelected:  { backgroundColor: C.primary },
  slotBooked:    { borderColor: C.border, backgroundColor: '#f7fafc' },
  slotText:      { fontSize: 12, fontWeight: '600', color: C.primary },
  slotTextBooked:{ color: C.muted },
  footer:        { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: C.card, padding: 16, paddingBottom: 24, elevation: 10 },
  confirmBtn:    { backgroundColor: C.primary, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  confirmDisabled:{ backgroundColor: '#a0aec0' },
  confirmText:   { color: '#fff', fontSize: 15, fontWeight: '700' },
});
