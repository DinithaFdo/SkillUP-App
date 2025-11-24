import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useAppSelector } from '../redux/hooks';
import CourseCard from '../components/CourseCard';
import { Course } from '../types';
import { lightColors, darkColors, spacing, typography } from '../styles/theme';
import { Feather } from '@expo/vector-icons';

const FavouritesScreen: React.FC = () => {
  const favourites = useAppSelector((state) => state.favourites.items);
  const themeMode = useAppSelector((state) => state.theme.mode);
  const colors = themeMode === 'light' ? lightColors : darkColors;

  const renderCourse = ({ item }: { item: Course }) => (
    <CourseCard course={item} />
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Feather name="heart" size={64} color={colors.textSecondary} />
      <Text style={[styles.emptyTitle, { color: colors.text }]}>
        No Favourites Yet
      </Text>
      <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
        Start adding courses to your favourites by tapping the heart icon on any course card.
      </Text>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={[styles.title, { color: colors.text }]}>
        My Favourites
      </Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        {favourites.length} {favourites.length === 1 ? 'course' : 'courses'} saved
      </Text>
    </View>
  );

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <FlatList
        data={favourites}
        renderItem={renderCourse}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={favourites.length > 0 ? renderHeader : null}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
      />
    </View>
  );
};

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContainer: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  header: {
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h2,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyTitle: {
    ...typography.h3,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  emptyText: {
    ...typography.body1,
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default FavouritesScreen;
