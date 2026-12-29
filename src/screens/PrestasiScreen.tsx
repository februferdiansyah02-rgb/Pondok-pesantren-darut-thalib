import React from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme/colors';
import SectionHeader from '../components/ui/SectionHeader';

const ACHIEVEMENTS = [
  {
    title: 'Juara Kitab Se-Sumatera Barat',
    year: '2025',
    desc: 'Santri Darut Thalib meraih Juara 1 dalam kejuaraan kitab kuning tingkat Sumatera Barat.',
    image: require('../assets/images/juara-lomba-kitab.jpeg'),
  },
  {
    title: 'Hafiz Indonesia 2026',
    year: '2026',
    desc: 'Juara 1 nilai tertinggi dalam kompetisi Hafiz Indonesia yang disiarkan di RCTI.',
    image: require('../assets/images/prestasi/hafiz-indonesia.jpg'),
  },
  {
    title: 'Medali Emas OSPN - Bahasa Inggris',
    year: '2025',
    desc: 'Meraih medali emas kategori Bahasa Inggris pada Olimpiade Sains Pancasila Nasional.',
    image: require('../assets/images/prestasi/medali-ospn.webp'),
  },
  {
    title: 'Juara Pidato Bahasa Arab Nasional',
    year: '2025',
    desc: 'Juara 3 lomba pidato bahasa Arab tingkat nasional di Universitas Sebelas Maret.',
    image: require('../assets/images/prestasi/pidato-arab.jpg'),
  },
  {
    title: 'Juara Liga Santri Nasional',
    year: '2024',
    desc: 'Tim futsal santri meraih gelar juara dalam Liga Santri Nasional di Sidoarjo.',
    image: require('../assets/images/liga-santri.jpeg'),
  },
  {
    title: 'Wisuda Kitab & Tahfidz',
    year: '2025',
    desc: 'Santri menyelesaikan khatam 12 kitab kuning dan meraih predikat santri unggulan.',
    image: require('../assets/images/prestasi/wisuda-kitab.webp'),
  },
];

const STATS = [
  {num: '20+', label: 'Prestasi Diraih'},
  {num: '10+', label: 'Kompetisi Diikuti'},
  {num: '5+', label: 'Tingkat Nasional'},
];

export default function PrestasiScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.heroEyebrow}>Kebanggaan Pesantren</Text>
        <Text style={styles.heroTitle}>Prestasi Santri</Text>
        <Text style={styles.heroDesc}>
          Buah dari ketekunan, disiplin, dan bimbingan yang istiqamah.
        </Text>
        <View style={styles.statsRow}>
          {STATS.map(s => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statNum}>{s.num}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader
          badge="Prestasi Unggulan"
          title="Pencapaian"
          highlight="Terbaik"
          subtitle="Beberapa prestasi yang berhasil diraih santri Darut Thalib."
        />
        {ACHIEVEMENTS.map(item => (
          <View key={item.title} style={styles.card}>
            <Image source={item.image} style={styles.cardImage} />
            <View style={styles.cardBody}>
              <View style={styles.yearBadge}>
                <Text style={styles.yearText}>{item.year}</Text>
              </View>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDesc}>{item.desc}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.cream},
  content: {paddingBottom: 24},
  hero: {
    backgroundColor: colors.primaryDark,
    paddingHorizontal: 20,
    paddingTop: 36,
    paddingBottom: 28,
  },
  heroEyebrow: {
    color: colors.goldLight,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  heroTitle: {color: colors.white, fontSize: 32, fontWeight: '800', marginBottom: 10},
  heroDesc: {color: '#dcebe4', fontSize: 15, lineHeight: 24},
  statsRow: {flexDirection: 'row', gap: 10, marginTop: 22},
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  statNum: {color: colors.goldLight, fontSize: 22, fontWeight: '800'},
  statLabel: {
    color: '#e6efe9',
    fontSize: 11,
    marginTop: 4,
    textAlign: 'center',
    paddingHorizontal: 4,
  },
  section: {paddingHorizontal: 20, paddingVertical: 32},
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 2},
  },
  cardImage: {width: '100%', height: 200, backgroundColor: '#ddd'},
  cardBody: {padding: 16},
  yearBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#e8f3ee',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 10,
  },
  yearText: {color: colors.primary, fontWeight: '700', fontSize: 12},
  cardTitle: {fontSize: 17, fontWeight: '800', color: colors.primaryDark, marginBottom: 6},
  cardDesc: {fontSize: 14, color: colors.muted, lineHeight: 22},
});
