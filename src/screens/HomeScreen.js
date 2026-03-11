import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, SafeAreaView, StatusBar,
} from 'react-native';
import { SPECIALTIES, DOCTORS } from '../api/mockData';

const C = { primary: '#1a56a0', bg: '#f0f4ff', card: '#fff', border: '#e2e8f0', muted: '#718096' };

export default function HomeScreen({ navigation }) {
  const topDoctors = DOCTORS.filter(d => d.rating >= 4.8);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={C.primary} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning 👋</Text>
            <Text style={styles.name}>Dharmender</Text>
          </View>
          <TouchableOpacity style={styles.notifBtn}>
            <Text style={{ fontSize: 22 }}>🔔</Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => navigation.navigate('DoctorList', { specialty: 'all' })}
        >
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchPlaceholder}>Search doctors, specialties...</Text>
        </TouchableOpacity>

        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Book a Teleconsult</Text>
          <Text style={styles.bannerSub}>Connect with top doctors from home</Text>
          <TouchableOpacity
            style={styles.bannerBtn}
            onPress={() => navigation.navigate('DoctorList', { specialty: 'all' })}
          >
            <Text style={styles.bannerBtnText}>Book Now →</Text>
          </TouchableOpacity>
        </View>

        {/* Specialties */}
        <Text style={styles.sectionTitle}>Browse Specialties</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.specRow}>
          {SPECIALTIES.slice(1).map(s => (
            <TouchableOpacity
              key={s.id}
              style={styles.specCard}
              onPress={() => navigation.navigate('DoctorList', { specialty: s.id, label: s.label })}
            >
              <Text style={styles.specIcon}>{s.icon}</Text>
              <Text style={styles.specLabel}>{s.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Top Doctors */}
        <Text style={styles.sectionTitle}>Top Rated Doctors</Text>
        {topDoctors.map(doc => (
          <TouchableOpacity
            key={doc.id}
            style={styles.docCard}
            onPress={() => navigation.navigate('Booking', { doctor: doc })}
          >
            <Text style={styles.docAvatar}>{doc.img}</Text>
            <View style={styles.docInfo}>
              <Text style={styles.docName}>{doc.name}</Text>
              <Text style={styles.docSpec}>{SPECIALTIES.find(s => s.id === doc.specialty)?.label}</Text>
              <Text style={styles.docHospital}>🏥 {doc.hospital}</Text>
            </View>
            <View style={styles.docRight}>
              <Text style={styles.rating}>⭐ {doc.rating}</Text>
              <Text style={styles.fee}>₹{doc.fee}</Text>
              <View style={[styles.availDot, { backgroundColor: doc.available ? '#38a169' : '#e53e3e' }]} />
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:             { flex: 1, backgroundColor: C.bg },
  header:           { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: C.primary, padding: 20, paddingTop: 16 },
  greeting:         { color: 'rgba(255,255,255,0.8)', fontSize: 13 },
  name:             { color: '#fff', fontSize: 20, fontWeight: '700' },
  notifBtn:         { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20, padding: 8 },
  searchBar:        { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, margin: 16, padding: 14, borderRadius: 50, gap: 10, elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6 },
  searchIcon:       { fontSize: 16 },
  searchPlaceholder:{ color: C.muted, fontSize: 14 },
  banner:           { backgroundColor: C.primary, marginHorizontal: 16, borderRadius: 16, padding: 20, marginBottom: 8 },
  bannerTitle:      { color: '#fff', fontSize: 18, fontWeight: '700' },
  bannerSub:        { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 4, marginBottom: 12 },
  bannerBtn:        { backgroundColor: '#fff', alignSelf: 'flex-start', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  bannerBtnText:    { color: C.primary, fontWeight: '700', fontSize: 13 },
  sectionTitle:     { fontSize: 16, fontWeight: '700', color: '#1a202c', marginHorizontal: 16, marginTop: 16, marginBottom: 10 },
  specRow:          { paddingLeft: 16, marginBottom: 4 },
  specCard:         { backgroundColor: C.card, borderRadius: 12, padding: 14, marginRight: 10, alignItems: 'center', minWidth: 80, elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4 },
  specIcon:         { fontSize: 28, marginBottom: 6 },
  specLabel:        { fontSize: 11, color: '#1a202c', fontWeight: '600', textAlign: 'center' },
  docCard:          { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, marginHorizontal: 16, marginBottom: 10, borderRadius: 14, padding: 14, elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4 },
  docAvatar:        { fontSize: 36, marginRight: 12 },
  docInfo:          { flex: 1 },
  docName:          { fontSize: 14, fontWeight: '700', color: '#1a202c' },
  docSpec:          { fontSize: 12, color: C.primary, marginTop: 2 },
  docHospital:      { fontSize: 11, color: C.muted, marginTop: 3 },
  docRight:         { alignItems: 'flex-end', gap: 4 },
  rating:           { fontSize: 12, fontWeight: '700' },
  fee:              { fontSize: 13, fontWeight: '700', color: C.primary },
  availDot:         { width: 8, height: 8, borderRadius: 4 },
});
