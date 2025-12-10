import React, { useState, useRef } from 'react';
import { View, StyleSheet, Dimensions, FlatList } from 'react-native';
import { Text, Button, useTheme, List } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

const { width } = Dimensions.get('window');

type OnboardingScreenProps = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const onboardingData = [
  {
    id: '1',
    title: 'Welcome to Planintel',
    description: 'Your comprehensive health and wellness companion. Manage your healthcare journey all in one place.',
    icon: 'hand-wave',
    color: '#3B82F6',
  },
  {
    id: '2',
    title: 'Track Your Health',
    description: 'Monitor vitals, medications, appointments, and health goals with easy-to-use tools and visualizations.',
    icon: 'heart-pulse',
    color: '#10B981',
  },
  {
    id: '3',
    title: 'Access Care Anywhere',
    description: 'Find providers, schedule appointments, and connect via telemedicine from the comfort of your home.',
    icon: 'video',
    color: '#8B5CF6',
  },
  {
    id: '4',
    title: 'Your Health Records',
    description: 'Securely store and access your medical records, insurance information, and lab results anytime.',
    icon: 'folder-lock',
    color: '#F59E0B',
  },
  {
    id: '5',
    title: 'Get Started',
    description: 'Create your account to begin your personalized health journey today.',
    icon: 'rocket-launch',
    color: '#EF4444',
  },
];

export default function OnboardingScreen({ navigation }: OnboardingScreenProps) {
  const theme = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = async () => {
    if (currentIndex < onboardingData.length - 1) {
      const nextIndex = currentIndex + 1;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setCurrentIndex(nextIndex);
    } else {
      await AsyncStorage.setItem('hasSeenOnboarding', 'true');
      // Navigation will happen automatically when RootNavigator detects the change
    }
  };

  const handleSkip = async () => {
    await AsyncStorage.setItem('hasSeenOnboarding', 'true');
    // Navigation will happen automatically when RootNavigator detects the change
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      flatListRef.current?.scrollToIndex({ index: prevIndex, animated: true });
      setCurrentIndex(prevIndex);
    }
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index || 0);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const renderItem = ({ item }: { item: typeof onboardingData[0] }) => (
    <View style={[styles.slide, { width }]}>
      <View style={[styles.iconContainer, { backgroundColor: `${item.color}20` }]}>
        <List.Icon icon={item.icon} color={item.color} size={80} />
      </View>
      <Text variant="headlineMedium" style={[styles.title, { color: theme.colors.onSurface }]}>
        {item.title}
      </Text>
      <Text variant="bodyLarge" style={[styles.description, { color: theme.colors.onSurfaceVariant }]}>
        {item.description}
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        ref={flatListRef}
        data={onboardingData}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        scrollEnabled={true}
      />

      {/* Pagination Dots */}
      <View style={styles.pagination}>
        {onboardingData.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor: index === currentIndex ? theme.colors.primary : theme.colors.surfaceVariant,
                width: index === currentIndex ? 24 : 8,
              },
            ]}
          />
        ))}
      </View>

      {/* Navigation Buttons */}
      <View style={styles.buttonContainer}>
        {currentIndex > 0 && (
          <Button
            mode="text"
            onPress={handlePrevious}
            style={styles.backButton}
          >
            Back
          </Button>
        )}

        {currentIndex < onboardingData.length - 1 && (
          <Button
            mode="text"
            onPress={handleSkip}
            style={styles.skipButton}
          >
            Skip
          </Button>
        )}

        <Button
          mode="contained"
          onPress={handleNext}
          style={styles.nextButton}
          contentStyle={{ paddingVertical: 8 }}
        >
          {currentIndex === onboardingData.length - 1 ? 'Get Started' : 'Next'}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  iconContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    textAlign: 'center',
    lineHeight: 24,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  backButton: {
    flex: 1,
  },
  skipButton: {
    flex: 1,
  },
  nextButton: {
    flex: 1,
  },
});
