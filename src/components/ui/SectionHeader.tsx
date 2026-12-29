import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors} from '../../theme/colors';

type Props = {
  badge: string;
  title: string;
  highlight: string;
  subtitle?: string;
  light?: boolean;
};

export default function SectionHeader({
  badge,
  title,
  highlight,
  subtitle,
  light,
}: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={[styles.badge, light && styles.badgeLight]}>{badge}</Text>
      <Text style={[styles.title, light && styles.titleLight]}>
        {title} <Text style={styles.highlight}>{highlight}</Text>
      </Text>
      {subtitle ? (
        <Text style={[styles.subtitle, light && styles.subtitleLight]}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {marginBottom: 20, alignItems: 'center'},
  badge: {
    color: colors.primary,
    backgroundColor: '#e8f3ee',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 10,
    overflow: 'hidden',
  },
  badgeLight: {backgroundColor: 'rgba(255,255,255,0.15)', color: colors.goldLight},
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.dark,
    textAlign: 'center',
    lineHeight: 34,
  },
  titleLight: {color: colors.white},
  highlight: {color: colors.gold},
  subtitle: {
    marginTop: 10,
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 22,
    fontSize: 14,
    paddingHorizontal: 8,
  },
  subtitleLight: {color: '#dcebe4'},
});
