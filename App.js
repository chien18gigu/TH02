import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { fetchCourses } from './src/api/coursesApi';
import CourseCard from './src/components/CourseCard';
import ErrorBanner from './src/components/ErrorBanner';
import FilterBar from './src/components/FilterBar';

export default function App() {
  const [courses, setCourses] = useState([]);
  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [search, setSearch] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('Tất cả');
  const [simulateError, setSimulateError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const loadCourses = useCallback(
    async ({ isPullRefresh = false, forceSimulate = simulateError } = {}) => {
      if (isPullRefresh) {
        setRefreshing(true);
      } else {
        setStatus('loading');
      }
      setErrorMessage('');

      try {
        const data = await fetchCourses({ simulateError: forceSimulate });
        setCourses(data);
        setStatus('success');
      } catch (err) {
        setErrorMessage(err?.message || 'Lỗi không xác định khi gọi API.');
        setStatus('error');
      } finally {
        setRefreshing(false);
      }
    },
    [simulateError]
  );

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((course) => {
      const matchLevel = selectedLevel === 'Tất cả' || course.level === selectedLevel;
      const matchQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.instructor.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q);
      return matchLevel && matchQuery;
    });
  }, [courses, search, selectedLevel]);

  const handleToggleSimulateError = () => {
    const next = !simulateError;
    setSimulateError(next);
    loadCourses({ forceSimulate: next });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>TH02 — Danh sách khóa học</Text>
            <Text style={styles.subtitle}>
              Trạng thái: {status.toUpperCase()} • Hiển thị {filteredCourses.length}/{courses.length}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.simBtn, simulateError && styles.simBtnActive]}
            onPress={handleToggleSimulateError}
          >
            <Text style={styles.simText}>
              {simulateError ? 'Đang giả lập lỗi' : 'Giả lập lỗi'}
            </Text>
          </TouchableOpacity>
        </View>

        <FilterBar
          search={search}
          onChangeSearch={setSearch}
          selectedLevel={selectedLevel}
          onSelectLevel={setSelectedLevel}
        />

        {status === 'loading' && !refreshing ? (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color="#0f766e" />
            <Text style={styles.loadingText}>Đang tải dữ liệu khóa học từ REST API...</Text>
          </View>
        ) : status === 'error' ? (
          <ErrorBanner
            message={errorMessage}
            onRetry={() => loadCourses({ forceSimulate: simulateError })}
            onDisableSimulate={
              simulateError
                ? () => {
                    setSimulateError(false);
                    loadCourses({ forceSimulate: false });
                  }
                : null
            }
          />
        ) : (
          <FlatList
            data={filteredCourses}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <CourseCard course={item} />}
            contentContainerStyle={styles.list}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => loadCourses({ isPullRefresh: true, forceSimulate: simulateError })}
              />
            }
            ListEmptyComponent={
              <View style={styles.centerBox}>
                <Text style={styles.emptyText}>Không có khóa học khớp với từ khóa hoặc bộ lọc.</Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f1f5f9' },
  container: { flex: 1, padding: 16, gap: 12 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { fontSize: 22, fontWeight: '800', color: '#0f172a' },
  subtitle: { fontSize: 12, color: '#475569', fontWeight: '600', marginTop: 2 },
  simBtn: {
    backgroundColor: '#e2e8f0',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },
  simBtnActive: { backgroundColor: '#fee2e2' },
  simText: { fontSize: 12, fontWeight: '700', color: '#0f172a' },
  list: { gap: 10, paddingBottom: 24 },
  centerBox: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, padding: 24 },
  loadingText: { fontSize: 14, color: '#334155', fontWeight: '600' },
  emptyText: { fontSize: 14, color: '#64748b', textAlign: 'center' },
});