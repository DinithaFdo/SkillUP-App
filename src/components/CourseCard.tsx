import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { addToFavourites, removeFromFavourites } from '../redux/slices/favouritesSlice';
import { storeFavourites } from '../utils/storage';
import { Course, MainStackParamList } from '../types';
import { lightColors, darkColors, spacing, borderRadius, typography, shadows } from '../styles/theme';

type NavigationProp = StackNavigationProp<MainStackParamList>;

interface Props {
  course: Course;
}

const CourseCard: React.FC<Props> = ({ course }) => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();
  const themeMode = useAppSelector((state) => state.theme.mode);
  const favourites = useAppSelector((state) => state.favourites.items);
  const colors = themeMode === 'light' ? lightColors : darkColors;

  const isFavourite = favourites.some(fav => fav.id === course.id);

  const handleFavouriteToggle = async () => {
    if (isFavourite) {
      dispatch(removeFromFavourites(course.id));
    } else {
      dispatch(addToFavourites(course));
    }
    
    // Update AsyncStorage
    const updatedFavourites = isFavourite 
      ? favourites.filter(fav => fav.id !== course.id)
      : [...favourites, course];
    
    await storeFavourites(updatedFavourites);
  };

  const handlePress = () => {
    navigation.navigate('CourseDetails', { course });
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

  const styles = createStyles(colors);

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: course.thumbnail }} style={styles.image} />
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(course.status || 'Active') }]}>
          <Text style={styles.statusText}>{course.status || 'Active'}</Text>
        </View>
        <TouchableOpacity
          style={styles.favouriteButton}
          onPress={handleFavouriteToggle}
        >
          <Feather
            name={isFavourite ? 'heart' : 'heart'}
            size={20}
            color={isFavourite ? colors.danger : colors.light}
            style={{ opacity: isFavourite ? 1 : 0.8 }}
          />
        </TouchableOpacity>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {course.title}
        </Text>
        
        <Text style={styles.description} numberOfLines={3}>
          {course.description}
        </Text>
        
        <View style={styles.footer}>
          <View style={styles.ratingContainer}>
            <Feather name="star" size={16} color={colors.warning} />
            <Text style={styles.rating}>{course.rating.toFixed(1)}</Text>
          </View>
          
          <View style={styles.priceContainer}>
            <Text style={styles.price}>${course.price}</Text>
            {course.discountPercentage > 0 && (
              <Text style={styles.discount}>-{Math.round(course.discountPercentage)}%</Text>
            )}
          </View>
        </View>
        
        <Text style={styles.category}>{course.category}</Text>
      </View>
    </TouchableOpacity>
  );
};

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.large,
    overflow: 'hidden',
    ...shadows.medium,
    marginBottom: spacing.md,
  },
  imageContainer: {
    position: 'relative',
    height: 200,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  statusBadge: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.medium,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  favouriteButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    ...typography.h4,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.body2,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    ...typography.body2,
    color: colors.text,
    marginLeft: spacing.sm,
    fontWeight: '600',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    ...typography.h4,
    color: colors.primary,
    fontWeight: 'bold',
  },
  discount: {
    ...typography.caption,
    color: colors.success,
    marginLeft: spacing.sm,
    fontWeight: '600',
  },
  category: {
    ...typography.caption,
    color: colors.textSecondary,
    textTransform: 'capitalize',
  },
});

export default CourseCard;
