import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { StackScreenProps } from '@react-navigation/stack';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { addToFavourites, removeFromFavourites } from '../redux/slices/favouritesSlice';
import { storeFavourites } from '../utils/storage';
import { MainStackParamList } from '../types';
import { lightColors, darkColors, spacing, borderRadius, typography, shadows } from '../styles/theme';

type Props = StackScreenProps<MainStackParamList, 'CourseDetails'>;

const CourseDetailsScreen: React.FC<Props> = ({ route }) => {
  const { course } = route.params;
  const dispatch = useAppDispatch();
  const themeMode = useAppSelector((state) => state.theme.mode);
  const favourites = useAppSelector((state) => state.favourites.items);
  const colors = themeMode === 'light' ? lightColors : darkColors;

  const isFavourite = favourites.some(fav => fav.id === course.id);

  const handleFavouriteToggle = async () => {
    if (isFavourite) {
      dispatch(removeFromFavourites(course.id));
      Alert.alert('Removed', 'Course removed from favourites');
    } else {
      dispatch(addToFavourites(course));
      Alert.alert('Added', 'Course added to favourites');
    }
    
    // Update AsyncStorage
    const updatedFavourites = isFavourite 
      ? favourites.filter(fav => fav.id !== course.id)
      : [...favourites, course];
    
    await storeFavourites(updatedFavourites);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Popular':
        return colors.warning;
      case 'New':
        return colors.success;
      case 'Active':
        return colors.info;
      case 'Featured':
        return colors.primary;
      default:
        return colors.primary;
    }
  };

  const originalPrice = course.price / (1 - course.discountPercentage / 100);

  const styles = createStyles(colors);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: course.thumbnail }} style={styles.image} />
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(course.status || 'Active') }]}>
          <Text style={styles.statusText}>{course.status || 'Active'}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{course.title}</Text>
            <Text style={styles.category}>{course.category}</Text>
          </View>
          
          <TouchableOpacity
            style={[styles.favouriteButton, isFavourite && styles.favouriteButtonActive]}
            onPress={handleFavouriteToggle}
          >
            <Feather
              name="heart"
              size={24}
              color={isFavourite ? colors.light : colors.textSecondary}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.ratingPriceContainer}>
          <View style={styles.ratingContainer}>
            <Feather name="star" size={20} color={colors.warning} />
            <Text style={styles.rating}>{course.rating.toFixed(1)}</Text>
            <Text style={styles.ratingCount}>({course.stock} reviews)</Text>
          </View>
          
          <View style={styles.priceContainer}>
            <Text style={styles.price}>${course.price.toFixed(2)}</Text>
            {course.discountPercentage > 0 && (
              <View style={styles.discountContainer}>
                <Text style={styles.originalPrice}>${originalPrice.toFixed(2)}</Text>
                <Text style={styles.discount}>-{Math.round(course.discountPercentage)}%</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{course.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Course Details</Text>
          <View style={styles.detailsContainer}>
            <View style={styles.detailItem}>
              <Feather name="tag" size={16} color={colors.textSecondary} />
              <Text style={styles.detailLabel}>Brand</Text>
              <Text style={styles.detailValue}>{course.brand}</Text>
            </View>
            
            <View style={styles.detailItem}>
              <Feather name="users" size={16} color={colors.textSecondary} />
              <Text style={styles.detailLabel}>Available Spots</Text>
              <Text style={styles.detailValue}>{course.stock}</Text>
            </View>
            
            <View style={styles.detailItem}>
              <Feather name="folder" size={16} color={colors.textSecondary} />
              <Text style={styles.detailLabel}>Category</Text>
              <Text style={styles.detailValue}>{course.category}</Text>
            </View>
          </View>
        </View>

        {course.images && course.images.length > 1 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Gallery</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.gallery}
            >
              {course.images.map((image, index) => (
                <Image 
                  key={index} 
                  source={{ uri: image }} 
                  style={styles.galleryImage} 
                />
              ))}
            </ScrollView>
          </View>
        )}

        <TouchableOpacity style={styles.enrollButton}>
          <Text style={styles.enrollButtonText}>Enroll Now</Text>
          <Feather name="arrow-right" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  imageContainer: {
    position: 'relative',
    height: 250,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  statusBadge: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.medium,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  titleContainer: {
    flex: 1,
    marginRight: spacing.md,
  },
  title: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  category: {
    ...typography.body1,
    color: colors.primary,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  favouriteButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  favouriteButtonActive: {
    backgroundColor: colors.danger,
    borderColor: colors.danger,
  },
  ratingPriceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
    paddingBottom: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    ...typography.h4,
    color: colors.text,
    marginLeft: spacing.sm,
    fontWeight: 'bold',
  },
  ratingCount: {
    ...typography.body2,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    ...typography.h3,
    color: colors.primary,
    fontWeight: 'bold',
  },
  discountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  originalPrice: {
    ...typography.body2,
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
    marginRight: spacing.sm,
  },
  discount: {
    ...typography.caption,
    color: colors.success,
    fontWeight: '600',
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  description: {
    ...typography.body1,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  detailsContainer: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.medium,
    padding: spacing.lg,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  detailLabel: {
    ...typography.body2,
    color: colors.textSecondary,
    marginLeft: spacing.md,
    flex: 1,
  },
  detailValue: {
    ...typography.body2,
    color: colors.text,
    fontWeight: '600',
  },
  gallery: {
    marginTop: spacing.md,
  },
  galleryImage: {
    width: 120,
    height: 80,
    borderRadius: borderRadius.medium,
    marginRight: spacing.md,
    resizeMode: 'cover',
  },
  enrollButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.medium,
    marginTop: spacing.lg,
    ...shadows.medium,
  },
  enrollButtonText: {
    ...typography.button,
    color: '#FFFFFF',
    marginRight: spacing.md,
  },
});

export default CourseDetailsScreen;
