import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme/colors';
import SectionHeader from '../components/ui/SectionHeader';
import {HOME_PROGRAMS} from '../data/home';

const SCHEDULE = [
  {time: '03.30 - 04.30', activity: 'Qiyamul Lail & Tahajjud'},
  {time: '04.30 - 05.30', activity: 'Shalat Subuh & Dzikir Pagi'},
  {time: '05.30 - 06.30', activity: 'Halaqah Tahfidz Qur\'an'},
  {time: '07.00 - 12.00', activity: 'Pendidikan Formal / Diniyah'},
  {time: '13.00 - 15.00', activity: 'Kajian Kitab Kuning'},
  {time: '16.00 - 17.00', activity: 'Olahraga / Pramuka / Ekstrakurikuler'},
  {time: '18.00 - 20.00', activity: 'Maghrib, Isya & Halaqah Malam'},
  {time: '20.00 - 21.30', activity: 'Belajar Mandiri & Murojaah'},
];

export default function ProgramScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.heroEyebrow}>Pendidikan Terpadu</Text>
        <Text style={styles.heroTitle}>Program Pendidikan</Text>
        <Text style={styles.heroDesc}>
          Kurikulum Darut Thalib memadukan ilmu agama, bahasa, karakter, dan
          kepemimpinan untuk membentuk santri yang unggul.
        </Text>
      </View>

      <View style={styles.section}>
        <SectionHeader
          badge="Program Kami"
          title="Semua"
          highlight="Program"
          subtitle="Program pembinaan yang dirancang untuk kebutuhan santri secara menyeluruh."
        />
        {HOME_PROGRAMS.map(p => (
          <View key={p.title} style={styles.card}>
            <Text style={styles.icon}>{p.icon}</Text>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{p.title}</Text>
              <Text style={styles.cardDesc}>{p.description}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={[styles.section, styles.sectionAlt]}>
        <SectionHeader
          badge="Jadwal Harian"
          title="Rutinitas"
          highlight="Santri"
          subtitle="Kedisiplinan harian yang membentuk karakter dan kemandirian."
        />
        {SCHEDULE.map((item, idx) => (
          <View key={item.time} style={[styles.scheduleRow, idx % 2 === 0 && styles.scheduleRowAlt]}>
            <Text style={styles.scheduleTime}>{item.time}</Text>
            <Text style={styles.scheduleActivity}>{item.activity}</Text>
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
    paddingBottom: 32,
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
  section: {paddingHorizontal: 20, paddingVertical: 32},
  sectionAlt: {backgroundColor: '#f3efe7'},
  card: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 2},
  },
  icon: {fontSize: 30, marginRight: 14, marginTop: 2},
  cardBody: {flex: 1},
  cardTitle: {fontSize: 17, fontWeight: '700', color: colors.primaryDark, marginBottom: 6},
  cardDesc: {fontSize: 14, color: colors.muted, lineHeight: 22},
  scheduleRow: {
    flexDirection: 'row',
    paddingVertical: 14,
    paddingHorizontal: 14,
    backgroundColor: colors.white,
    borderRadius: 10,
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  scheduleRowAlt: {backgroundColor: '#eef5f1'},
  scheduleTime: {width: 110, color: colors.primary, fontWeight: '700', fontSize: 13},
  scheduleActivity: {flex: 1, color: colors.text, fontSize: 14, lineHeight: 20},
});
