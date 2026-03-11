import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  SafeAreaView, ActivityIndicator, TextInput,
} from 'react-native';
import { fetchDoctors, SPECIALTIES } from '../api/mockData';

const C = { primary: '#1a56a0', bg: '#f0f4ff', card: '#fff', border: '#e2e8f0', muted: '#718096' };

export default function DoctorListScreen({ route, navigation }) {
  const { specialty = 'all', label = 'All Doctors' } = route.params || {};
  const [doctors,     setDoctors]     = useState([]);
  const [filtered,    setFiltered]    = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [search,      setSearch]      = useState('');
  const [activeSpec,  setActiveSpec]  = useState(specialty);

  useEffect(() => {
    setLoading(true);
    fetchDoctors(activeSpec).then(data => {
      setDoctors(data);
      setFiltered(data);
      setLoading(false);
    });
  }, [activeSpec]);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(doctors.filter(d =>
      d.name.toLowerCase().includes(q) || d.hospital.toLowerCase().includes(q)
    ));
  }, [search, doctors]);

  const renderDoctor = ({ item: doc }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Booking', { doctor: doc })}
    >
      <Text style={styles.avatar}>{doc.img}</Text>
      <View style={styles.info}>
        <Text style={styles.name}>{doc.name}</Text>
        <Text style={styles.spec}>{SPECIALTIES.find(s => s.id === doc.specialty)?.label} · {doc.experience} yrs</Text>
        <Text style={styles.hospital}>🏥 {doc.hospital}</Text>
        <View style={styles.row}>
          <Text style={styles.rating}>⭐ {doc.rating}</Text>
          <Text style={styles.fee}>₹{doc.fee} / visit</Text>
        </View>
      </View>
      <View style={styles.right}>
        <View style={[styles.availBadge, { backgroundColor: doc.available ? '#f0fff4' : '#fff5f5' }]}>
          <Text style={[styles.availText, { color: doc.available ? '#276749' : '#c53030' }]}>
            {doc.available ? 'Available' : 'Busy'}
          </Text>
        </View>
        <Text style={styles.chevron}>›</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{label}</Text>
        <View style={{ width: 36 }} />
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.search}
          placeholder="Search by name or hospital..."
          value={search}
          onChangeText={setSearch}
          placeholderTextColor={C.muted}
        />
      </View>

      {/* Specialty Filters */}
      <FlatList
        data={SPECIALTIES}
        keyExtractor={i => i.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.filterChip, activeSpec === item.id && styles.filterActive]}
            onPress={() => setActiveSpec(item.id)}
          >
            <Text style={[styles.filterText, activeSpec === item.id && styles.filterTextActive]}>
              {item.icon} {item.label}
            </Text>
          </TouchableOpacity>
        )}
      />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={C.primary} />
          <Text style={styles.loadText}>Finding doctors...</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={i => String(i.id)}
          renderItem={renderDoctor}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>No doctors found.</Text>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: C.bg },
  header:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: C.primary, paddingHorizontal: 16, paddingVertical: 14 },
  backBtn:      { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  backIcon:     { color: '#fff', fontSize: 18, fontWeight: '700' },
  title:        { color: '#fff', fontSize: 17, fontWeight: '700' },
  searchRow:    { margin: 14 },
  search:       { backgroundColor: C.card, borderRadius: 50, paddingHorizontal: 18, paddingVertical: 12, fontSize: 14, color: '#1a202c', elevation: 2 },
  filterRow:    { paddingHorizontal: 14, gap: 8, marginBottom: 8 },
  filterChip:   { borderWidth: 1.5, borderColor: C.border, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: C.card },
  filterActive: { backgroundColor: C.primary, borderColor: C.primary },
  filterText:   { fontSize: 12, fontWeight: '600', color: C.muted },
  filterTextActive: { color: '#fff' },
  list:         { paddingHorizontal: 14, paddingBottom: 20 },
  card:         { flexDirection: 'row', backgroundColor: C.card, borderRadius: 14, padding: 14, marginBottom: 10, elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4 },
  avatar:       { fontSize: 40, marginRight: 12, alignSelf: 'center' },
  info:         { flex: 1 },
  name:         { fontSize: 14, fontWeight: '700', color: '#1a202c' },
  spec:         { fontSize: 12, color: C.primary, marginTop: 2 },
  hospital:     { fontSize: 11, color: C.muted, marginTop: 3 },
  row:          { flexDirection: 'row', gap: 10, marginTop: 5 },
  rating:       { fontSize: 12, fontWeight: '600' },
  fee:          { fontSize: 12, fontWeight: '600', color: '#276749' },
  right:        { alignItems: 'flex-end', justifyContent: 'space-between' },
  availBadge:   { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  availText:    { fontSize: 11, fontWeight: '700' },
  chevron:      { fontSize: 22, color: C.muted },
  center:       { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  loadText:     { color: C.muted, fontSize: 14 },
  empty:        { textAlign: 'center', color: C.muted, padding: 30 },
});
