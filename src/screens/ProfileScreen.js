import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

const C = { primary: '#1a56a0', bg: '#f0f4ff', card: '#fff', muted: '#718096' };

const MENU = [
  { icon: '📋', label: 'Medical History' },
  { icon: '💊', label: 'Prescriptions' },
  { icon: '🔔', label: 'Notifications' },
  { icon: '🔒', label: 'Privacy & Security' },
  { icon: '❓', label: 'Help & Support' },
  { icon: '⭐', label: 'Rate the App' },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.avatar}>👤</Text>
          <Text style={styles.name}>Dharmender Singh</Text>
          <Text style={styles.email}>dharmendersingh9005@gmail.com</Text>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}><Text style={styles.statNum}>3</Text><Text style={styles.statLabel}>Bookings</Text></View>
          <View style={styles.stat}><Text style={styles.statNum}>2</Text><Text style={styles.statLabel}>Doctors</Text></View>
          <View style={styles.stat}><Text style={styles.statNum}>5</Text><Text style={styles.statLabel}>Saved</Text></View>
        </View>

        <View style={styles.section}>
          {MENU.map(item => (
            <TouchableOpacity key={item.label} style={styles.menuItem}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>🚪 Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:       { flex: 1, backgroundColor: C.bg },
  header:     { backgroundColor: C.primary, alignItems: 'center', padding: 28 },
  avatar:     { fontSize: 60, marginBottom: 8 },
  name:       { color: '#fff', fontSize: 20, fontWeight: '700' },
  email:      { color: 'rgba(255,255,255,0.75)', fontSize: 13, marginTop: 4 },
  editBtn:    { marginTop: 12, backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 20, paddingVertical: 7, borderRadius: 20 },
  editText:   { color: '#fff', fontWeight: '600', fontSize: 13 },
  statsRow:   { flexDirection: 'row', backgroundColor: C.card, marginHorizontal: 16, marginTop: -16, borderRadius: 14, elevation: 4, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6 },
  stat:       { flex: 1, alignItems: 'center', paddingVertical: 16 },
  statNum:    { fontSize: 20, fontWeight: '700', color: C.primary },
  statLabel:  { fontSize: 11, color: C.muted, marginTop: 2 },
  section:    { backgroundColor: C.card, marginHorizontal: 16, marginTop: 16, borderRadius: 14, overflow: 'hidden', elevation: 2 },
  menuItem:   { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#e2e8f0' },
  menuIcon:   { fontSize: 20, marginRight: 14 },
  menuLabel:  { flex: 1, fontSize: 14, color: '#1a202c', fontWeight: '500' },
  chevron:    { fontSize: 20, color: C.muted },
  logoutBtn:  { margin: 16, backgroundColor: '#fff5f5', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  logoutText: { color: '#e53e3e', fontSize: 14, fontWeight: '700' },
});
