import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchCoursesStart, fetchCoursesSuccess, fetchCoursesFailure } from '../redux/slices/coursesSlice';
import { coursesAPI } from '../services/api';
import CourseCard from '../components/CourseCard';
import { Course } from '../types';
import { lightColors, darkColors, spacing, typography } from '../styles/theme';

const HomeScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { courses, isLoading, error } = useAppSelector((state) => state.courses);
  const themeMode = useAppSelector((state) => state.theme.mode);
  const colors = themeMode === 'light' ? lightColors : darkColors;

  const fetchCourses = async () => {
    dispatch(fetchCoursesStart());
    try {
      const coursesData = await coursesAPI.fetchCourses(20);
      dispatch(fetchCoursesSuccess(coursesData));
    } catch (err: any) {
      dispatch(fetchCoursesFailure(err.message));
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const renderCourse = ({ item }: { item: Course }) => (
    <CourseCard course={item} />
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
        No courses available
      </Text>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={[styles.welcomeText, { color: colors.text }]}>
        Welcome to SkillUp!
      </Text>
      <Text style={[styles.subText, { color: colors.textSecondary }]}>
        Discover amazing courses to enhance your skills
      </Text>
    </View>
  );

  const styles = createStyles(colors);

  if (error && courses.length === 0) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={[styles.errorText, { color: colors.danger }]}>
          {error}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={courses}
        renderItem={renderCourse}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={fetchCourses}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
      />
      
      {isLoading && courses.length === 0 && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
            Loading courses...
          </Text>
        </View>
      )}
    </View>
  );
};

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    paddingVertical: spacing.lg,
  },
  welcomeText: {
    ...typography.h2,
    marginBottom: spacing.sm,
  },
  subText: {
    ...typography.body1,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    ...typography.body1,
  },
  errorText: {
    ...typography.body1,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  loadingText: {
    ...typography.body1,
    marginTop: spacing.md,
  },
});

export default HomeScreen;
