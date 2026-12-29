import React from 'react';
import {
  Image,
  ImageBackground,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import SectionHeader from '../components/ui/SectionHeader';
import {colors} from '../theme/colors';
import {
  ABOUT_STATS,
  FACILITIES,
  HOME_ACHIEVEMENTS,
  HOME_GALLERY,
  HOME_PROGRAMS,
  TESTIMONIALS,
} from '../data/home';
import {CONTACT_INFO, SITE} from '../data/site';
import {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({navigation}: Props) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ImageBackground
        source={require('../assets/images/santri-belajar.png')}
        style={styles.hero}
        imageStyle={styles.heroImage}>
        <View style={styles.heroOverlay}>
          <Text style={styles.heroEyebrow}>Selamat Datang di</Text>
          <Text style={styles.heroTitle}>{SITE.name}</Text>
          <Text style={styles.heroTagline}>{SITE.tagline}</Text>
          <View style={styles.heroActions}>
            <TouchableOpacity
              style={styles.btnPrimary}
              onPress={() => navigation.navigate('Program')}>
              <Text style={styles.btnPrimaryText}>Lihat Program</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.btnOutline}
              onPress={() => Linking.openURL(SITE.whatsappHref)}>
              <Text style={styles.btnOutlineText}>Hubungi Kami</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.statsRow}>
            {ABOUT_STATS.map(s => (
              <View key={s.label} style={styles.statCard}>
                <Text style={styles.statNumber}>
                  {s.target}
                  {s.suffix || ''}
                </Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </ImageBackground>

      <View style={styles.section}>
        <SectionHeader
          badge="Tentang Kami"
          title="Membangun Generasi"
          highlight="Qur'ani"
          subtitle="Darut Thalib adalah pondok pesantren di Kota Solok yang berkomitmen mencetak santri berakhlak mulia, berilmu luas, dan siap mengabdi untuk umat."
        />
        <View style={styles.aboutCard}>
          <Image source={require('../assets/images/galeri/kegiatan-2.jpg')} style={styles.aboutImage} />
          <View style={styles.aboutBody}>
            <Text style={styles.aboutText}>
              Dengan kurikulum terpadu antara tahfidz, kajian kitab kuning, bahasa,
              dan pembinaan karakter, kami mendampingi santri tumbuh menjadi pribadi
              yang beriman, mandiri, dan berwawasan.
            </Text>
          </View>
        </View>
      </View>

      <View style={[styles.section, styles.sectionAlt]}>
        <SectionHeader
          badge="Program Unggulan"
          title="Program"
          highlight="Pendidikan"
          subtitle="Beragam program untuk membentuk santri yang seimbang dalam ilmu, adab, dan keterampilan."
        />
        {HOME_PROGRAMS.map(p => (
          <TouchableOpacity
            key={p.title}
            style={styles.card}
            onPress={() => navigation.navigate(p.screen)}>
            <Text style={styles.cardIcon}>{p.icon}</Text>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{p.title}</Text>
              <Text style={styles.cardDesc}>{p.description}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <SectionHeader
          badge="Prestasi"
          title="Prestasi"
          highlight="Santri"
          subtitle="Bukti nyata dedikasi santri dan pembina dalam mengukir prestasi."
        />
        <View style={styles.grid2}>
          {HOME_ACHIEVEMENTS.map(a => (
            <TouchableOpacity
              key={a.title}
              style={styles.achievementCard}
              onPress={() => navigation.navigate('Prestasi')}>
              <Text style={styles.achievementIcon}>{a.icon}</Text>
              <Text style={styles.achievementTitle}>{a.title}</Text>
              <Text style={styles.achievementDesc}>{a.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={[styles.section, styles.sectionAlt]}>
        <SectionHeader
          badge="Fasilitas"
          title="Fasilitas"
          highlight="Pesantren"
          subtitle="Lingkungan belajar yang nyaman dan mendukung perkembangan santri."
        />
        <View style={styles.grid2}>
          {FACILITIES.map(f => (
            <View key={f.title} style={styles.facilityCard}>
              <Image source={f.image} style={styles.facilityImage} />
              <View style={styles.facilityBody}>
                <Text style={styles.facilityTitle}>{f.title}</Text>
                <Text style={styles.facilityDesc}>{f.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader
          badge="Testimoni"
          title="Kata"
          highlight="Alumni"
          subtitle="Cerita dari para alumni yang pernah menimba ilmu di Darut Thalib."
        />
        {TESTIMONIALS.map(t => (
          <View key={t.name} style={styles.testimonialCard}>
            <Text style={styles.quoteMark}>“</Text>
            <Text style={styles.testimonialText}>{t.text}</Text>
            <View style={styles.testimonialFooter}>
              <Image source={t.image} style={styles.avatar} />
              <View>
                <Text style={styles.testimonialName}>{t.name}</Text>
                <Text style={styles.testimonialRole}>{t.role}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <View style={[styles.section, styles.sectionAlt]}>
        <SectionHeader badge="Galeri" title="Galeri" highlight="Kegiatan" />
        <View style={styles.galleryGrid}>
          {HOME_GALLERY.map((g, i) => (
            <Image key={i} source={g.image} style={styles.galleryImage} />
          ))}
        </View>
      </View>

      <View style={styles.contactSection}>
        <SectionHeader
          badge="Kontak"
          title="Hubungi"
          highlight="Kami"
          subtitle="Punya pertanyaan atau ingin mendaftar? Kami siap membantu."
          light
        />
        {CONTACT_INFO.map(item => (
          <TouchableOpacity
            key={item.label}
            style={styles.contactRow}
            activeOpacity={item.href ? 0.7 : 1}
            onPress={() => item.href && Linking.openURL(item.href)}>
            <Text style={styles.contactIcon}>{item.icon}</Text>
            <View style={styles.contactBody}>
              <Text style={styles.contactLabel}>{item.label}</Text>
              <Text style={[styles.contactValue, item.href && styles.contactLink]}>
                {item.value}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={styles.mapBtn}
          onPress={() => Linking.openURL(SITE.mapUrl)}>
          <Text style={styles.mapBtnText}>Buka di Google Maps</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Image source={require('../assets/images/logo.jpeg')} style={styles.footerLogo} />
        <Text style={styles.footerName}>{SITE.name}</Text>
        <Text style={styles.footerCity}>{SITE.city}</Text>
        <Text style={styles.footerCopy}>© 2026 {SITE.shortName}. All rights reserved.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.cream},
  content: {paddingBottom: 0},
  hero: {minHeight: 520},
  heroImage: {resizeMode: 'cover'},
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(13,61,38,0.78)',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 28,
    justifyContent: 'flex-end',
  },
  heroEyebrow: {
    color: colors.goldLight,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  heroTitle: {color: colors.white, fontSize: 34, fontWeight: '800', lineHeight: 42},
  heroTagline: {color: '#e6efe9', fontSize: 15, lineHeight: 24, marginTop: 12},
  heroActions: {flexDirection: 'row', gap: 12, marginTop: 24, flexWrap: 'wrap'},
  btnPrimary: {
    backgroundColor: colors.gold,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 10,
  },
  btnPrimaryText: {color: colors.primaryDark, fontWeight: '800', fontSize: 14},
  btnOutline: {
    borderWidth: 1.5,
    borderColor: colors.white,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 10,
  },
  btnOutlineText: {color: colors.white, fontWeight: '700', fontSize: 14},
  statsRow: {flexDirection: 'row', marginTop: 28, gap: 10},
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  statNumber: {color: colors.goldLight, fontSize: 22, fontWeight: '800'},
  statLabel: {color: '#e6efe9', fontSize: 11, marginTop: 4, textAlign: 'center'},
  section: {paddingHorizontal: 20, paddingVertical: 36},
  sectionAlt: {backgroundColor: '#f3efe7'},
  aboutCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 2},
  },
  aboutImage: {width: '100%', height: 220},
  aboutBody: {padding: 18},
  aboutText: {color: colors.text, lineHeight: 24, fontSize: 15},
  card: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    alignItems: 'flex-start',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 2},
  },
  cardIcon: {fontSize: 28, marginRight: 14, marginTop: 2},
  cardBody: {flex: 1},
  cardTitle: {fontSize: 16, fontWeight: '700', color: colors.primaryDark, marginBottom: 4},
  cardDesc: {fontSize: 13, color: colors.muted, lineHeight: 20},
  grid2: {flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between'},
  achievementCard: {
    width: '48.5%',
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 2},
  },
  achievementIcon: {fontSize: 28, marginBottom: 8},
  achievementTitle: {fontSize: 14, fontWeight: '700', color: colors.primaryDark, marginBottom: 6},
  achievementDesc: {fontSize: 12, color: colors.muted, lineHeight: 18},
  facilityCard: {
    width: '48.5%',
    backgroundColor: colors.white,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 2},
  },
  facilityImage: {width: '100%', height: 120},
  facilityBody: {padding: 12},
  facilityTitle: {fontSize: 14, fontWeight: '700', color: colors.primaryDark, marginBottom: 4},
  facilityDesc: {fontSize: 12, color: colors.muted, lineHeight: 18},
  testimonialCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 2},
  },
  quoteMark: {fontSize: 40, color: colors.gold, lineHeight: 40, marginBottom: 4},
  testimonialText: {color: colors.text, lineHeight: 22, fontSize: 14, fontStyle: 'italic'},
  testimonialFooter: {flexDirection: 'row', alignItems: 'center', marginTop: 16},
  avatar: {width: 44, height: 44, borderRadius: 22, marginRight: 12, backgroundColor: '#ddd'},
  testimonialName: {fontWeight: '700', color: colors.primaryDark, fontSize: 14},
  testimonialRole: {color: colors.muted, fontSize: 12, marginTop: 2},
  galleryGrid: {flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between'},
  galleryImage: {
    width: '48.5%',
    height: 150,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: '#ddd',
  },
  contactSection: {
    backgroundColor: colors.primaryDark,
    paddingHorizontal: 20,
    paddingVertical: 36,
  },
  contactRow: {flexDirection: 'row', marginBottom: 16, alignItems: 'flex-start'},
  contactIcon: {fontSize: 20, marginRight: 12, marginTop: 2},
  contactBody: {flex: 1},
  contactLabel: {color: colors.goldLight, fontSize: 12, fontWeight: '700', marginBottom: 2},
  contactValue: {color: '#e8efe9', fontSize: 14, lineHeight: 21},
  contactLink: {textDecorationLine: 'underline'},
  mapBtn: {
    marginTop: 10,
    backgroundColor: colors.gold,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  mapBtnText: {color: colors.primaryDark, fontWeight: '800', fontSize: 14},
  footer: {
    backgroundColor: '#0a2a1a',
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  footerLogo: {width: 56, height: 56, borderRadius: 28, marginBottom: 10},
  footerName: {color: colors.white, fontWeight: '700', fontSize: 16, textAlign: 'center'},
  footerCity: {color: '#b9ccc2', fontSize: 13, marginTop: 4},
  footerCopy: {color: '#7fa592', fontSize: 12, marginTop: 14},
});
