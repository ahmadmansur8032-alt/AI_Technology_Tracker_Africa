import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  StatusBar, Pressable, ActivityIndicator
} from 'react-native';
import * as Location from 'expo-location';

export default function App() {
  const [place, setPlace] = useState(null);
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getLocation = async () => {
    setLoading(true);
    setError('');

    try {
      const permission = await Location.requestForegroundPermissionsAsync();

      if (permission.status !== 'granted') {
        setError('An hana GPS permission. Ka ba application damar amfani da location.');
        setLoading(false);
        return;
      }

      const enabled = await Location.hasServicesEnabledAsync();

      if (!enabled) {
        setError('Ka kunna Location/GPS a wayarka.');
        setLoading(false);
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setCoords(position.coords);

      const results = await Location.reverseGeocodeAsync({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });

      if (results.length > 0) {
        setPlace(results[0]);
      } else {
        setError('An gano coordinates amma ba a samu sunan wurin ba.');
      }
    } catch (e) {
      setError('An kasa gano location. Ka duba GPS da internet.');
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#071B2B" />

      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.logo}>⚡ AI TECHNOLOGY</Text>
          <Text style={styles.brand}>TRACKER AFRICA</Text>
          <Text style={styles.tagline}>Smart Electricity Monitoring System</Text>
        </View>

        <View style={styles.location}>
          <Text style={styles.small}>YOUR CURRENT LOCATION</Text>

          {loading ? (
            <ActivityIndicator color="#38D9A9" size="large" />
          ) : (
            <>
              <Text style={styles.locationTitle}>
                📍 {place?.city || place?.district || place?.subregion || 'Location not detected'}
              </Text>
              <Text style={styles.muted}>
                Unguwa: {place?.district || place?.subregion || place?.street || 'Ba a samu ba'}
              </Text>
              <Text style={styles.muted}>
                Jiha: {place?.region || 'Ba a samu ba'}
              </Text>
              <Text style={styles.muted}>
                Ƙasa: {place?.country || 'Ba a samu ba'}
              </Text>
            </>
          )}

          {coords && (
            <Text style={styles.coordinates}>
              Latitude: {coords.latitude.toFixed(6)}{"\n"}
              Longitude: {coords.longitude.toFixed(6)}
            </Text>
          )}

          {error !== '' && <Text style={styles.error}>{error}</Text>}

          <Pressable style={styles.button} onPress={getLocation} disabled={loading}>
            <Text style={styles.buttonText}>
              {loading ? 'SEARCHING...' : '📍 DETECT MY LOCATION'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.powerCard}>
          <Text style={styles.cardLabel}>LIVE ELECTRICITY STATUS</Text>
          <Text style={styles.bolt}>⚡</Text>
          <Text style={styles.status}>NOT CONNECTED</Text>
          <Text style={styles.statusInfo}>
            Ba a haɗa Smart Electricity Sensor ba tukuna.
          </Text>
          <View style={styles.line} />
          <Text style={styles.sensor}>SMART SENSOR: OFFLINE</Text>
        </View>

        <Text style={styles.sectionTitle}>POWER MONITORING</Text>

        <View style={styles.grid}>
          <Info icon="📍" title="GPS LOCATION" value={coords ? 'ACTIVE' : 'PENDING'} />
          <Info icon="🤖" title="AI ANALYSIS" value="READY" />
          <Info icon="⚡" title="POWER STATUS" value="UNKNOWN" />
          <Info icon="📡" title="SMART SENSOR" value="OFFLINE" />
        </View>

        <View style={styles.history}>
          <Text style={styles.historyTitle}>🕒 ELECTRICITY HISTORY</Text>
          <Text style={styles.historyText}>
            Za a fara adana tarihin wuta bayan haɗa Smart Sensor.
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>AI TECHNOLOGY TRACKER AFRICA</Text>
          <Text style={styles.footerText}>Smart Power. Smart Africa. Better Future.</Text>
          <Text style={styles.footerText}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}

function Info({ icon, title, value }) {
  return (
    <View style={styles.infoCard}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#071B2B' },
  header: { padding: 25, paddingTop: 35 },
  logo: { color: '#38D9A9', fontSize: 22, fontWeight: '900' },
  brand: { color: '#FFFFFF', fontSize: 25, fontWeight: '900', marginTop: 3 },
  tagline: { color: '#9BB4C5', fontSize: 12, marginTop: 7 },
  location: { margin: 18, padding: 18, backgroundColor: '#102D42', borderRadius: 15 },
  small: { color: '#38D9A9', fontSize: 11, fontWeight: 'bold', marginBottom: 12 },
  locationTitle: { color: 'white', fontSize: 20, fontWeight: 'bold', marginTop: 8 },
  muted: { color: '#A8BDCA', fontSize: 13, marginTop: 8 },
  coordinates: { color: '#38D9A9', fontSize: 12, marginTop: 14, lineHeight: 21 },
  error: { color: '#FF7777', marginTop: 12, fontSize: 12 },
  button: { backgroundColor: '#13A985', padding: 15, borderRadius: 10, marginTop: 17, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 12 },
  powerCard: { margin: 18, padding: 22, borderRadius: 20, backgroundColor: '#103D48', alignItems: 'center', borderWidth: 1, borderColor: '#236B69' },
  cardLabel: { color: '#A8DCD1', fontSize: 12, fontWeight: 'bold' },
  bolt: { fontSize: 55, marginTop: 12 },
  status: { color: '#FFD166', fontSize: 23, fontWeight: '900', marginTop: 8 },
  statusInfo: { color: '#D2E4E6', fontSize: 12, textAlign: 'center', marginTop: 10 },
  line: { height: 1, backgroundColor: '#32636A', width: '100%', marginVertical: 17 },
  sensor: { color: '#FFD166', fontSize: 11, fontWeight: 'bold' },
  sectionTitle: { color: 'white', fontSize: 15, fontWeight: 'bold', marginHorizontal: 20, marginVertical: 13 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12 },
  infoCard: { width: '46%', backgroundColor: '#102D42', margin: '2%', padding: 16, borderRadius: 14 },
  icon: { fontSize: 24 },
  infoTitle: { color: '#91ADBF', fontSize: 10, marginTop: 12 },
  infoValue: { color: 'white', fontSize: 16, fontWeight: 'bold', marginTop: 5 },
  history: { margin: 18, backgroundColor: '#102D42', padding: 17, borderRadius: 14 },
  historyTitle: { color: 'white', fontSize: 15, fontWeight: 'bold' },
  historyText: { color: '#A8BDCA', fontSize: 12, marginTop: 12 },
  footer: { alignItems: 'center', padding: 25 },
  footerTitle: { color: '#38D9A9', fontSize: 12, fontWeight: 'bold' },
  footerText: { color: '#9BB4C5', fontSize: 11, marginTop: 8 },
});
