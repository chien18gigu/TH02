import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const LEVELS = ['Tất cả', 'Cơ bản', 'Trung cấp', 'Nâng cao'];

export default function FilterBar({
  search,
  onChangeSearch,
  selectedLevel,
  onSelectLevel,
}) {
  return (
    <View style={styles.wrapper}>
      <TextInput
        value={search}
        onChangeText={onChangeSearch}
        placeholder="Tìm theo tên khóa học, giảng viên hoặc nội dung..."
        placeholderTextColor="#94a3b8"
        style={styles.input}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {LEVELS.map((level) => {
          const active = level === selectedLevel;
          return (
            <TouchableOpacity
              key={level}
              onPress={() => onSelectLevel(level)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{level}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 10 },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0f172a',
  },
  chips: { gap: 8 },
  chip: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipActive: { backgroundColor: '#0f766e', borderColor: '#0f766e' },
  chipText: { fontSize: 12, fontWeight: '700', color: '#334155' },
  chipTextActive: { color: '#ffffff' },
});