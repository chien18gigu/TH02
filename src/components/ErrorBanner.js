import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ErrorBanner({ message, onRetry, onDisableSimulate }) {
  return (
    <View style={styles.box}>
      <Text style={styles.heading}>Không thể tải dữ liệu khóa học</Text>
      <Text style={styles.message}>{message}</Text>
      <Text style={styles.hint}>
        Gợi ý: Kiểm tra Wi-Fi/dữ liệu di động, tắt chế độ máy bay hoặc thử tải lại API.
      </Text>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.retryBtn} onPress={onRetry}>
          <Text style={styles.retryText}>Tải lại</Text>
        </TouchableOpacity>
        {onDisableSimulate ? (
          <TouchableOpacity style={styles.secondaryBtn} onPress={onDisableSimulate}>
            <Text style={styles.secondaryText}>Tắt mô phỏng lỗi</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
    borderRadius: 14,
    padding: 16,
    gap: 8,
  },
  heading: { fontSize: 16, fontWeight: '800', color: '#991b1b' },
  message: { fontSize: 13, color: '#7f1d1d', fontWeight: '600' },
  hint: { fontSize: 12, color: '#991b1b', lineHeight: 18 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 6 },
  retryBtn: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  retryText: { color: '#ffffff', fontWeight: '700', fontSize: 13 },
  secondaryBtn: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#fca5a5',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  secondaryText: { color: '#991b1b', fontWeight: '700', fontSize: 13 },
});