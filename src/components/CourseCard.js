import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function CourseCard({ course }) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.badge}>{course.level}</Text>
        <Text style={styles.credits}>{course.credits} tín chỉ</Text>
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {course.title}
      </Text>
      <Text style={styles.instructor}>GV: {course.instructor}</Text>
      <Text style={styles.summary} numberOfLines={3}>
        {course.summary}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 6,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0f766e',
    backgroundColor: '#ccfbf1',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  credits: { fontSize: 12, fontWeight: '700', color: '#475569' },
  title: { fontSize: 16, fontWeight: '800', color: '#0f172a', textTransform: 'capitalize' },
  instructor: { fontSize: 12, fontWeight: '600', color: '#1d4ed8' },
  summary: { fontSize: 13, color: '#475569', lineHeight: 19 },
});