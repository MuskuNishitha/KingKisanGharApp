import {StyleSheet, Text, View, Animated} from 'react-native';
import React, { useEffect } from 'react';

const AnimatedLoader = () => {
  const shimmerAnim = new Animated.Value(0);

  useEffect(() => {
    const startShimmer = () => {
      shimmerAnim.setValue(0);
      Animated.loop(
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ).start();
    };

    startShimmer();
  }, [shimmerAnim]);

  const shimmerTranslateX = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-400, 400], // Adjust these values as needed
  });

  return (
    <View style={styles.skeletonContainer}>
      <View style={styles.skeletonBoxContainer}>
        <Animated.View
          style={[
            styles.skeletonBox,
            {transform: [{translateX: shimmerTranslateX}]},
          ]}
        />
        <Animated.View
          style={[
            styles.skeletonLine,
            {transform: [{translateX: shimmerTranslateX}]},
          ]}
        />
        <Animated.View
          style={[
            styles.skeletonLineShort,
            {transform: [{translateX: shimmerTranslateX}]},
          ]}
        />
      </View>
    </View>
  );
};

export default AnimatedLoader;

const styles = StyleSheet.create({
  skeletonBoxContainer: {
    // This container helps in avoiding potential layout issues
    overflow: 'hidden',
  },
  skeletonBox: {
    width: '100%',
    height: 200,
    backgroundColor: '#E1E9EE',
    borderRadius: 10,
    marginBottom: 10,
  },
  skeletonLine: {
    width: '80%',
    height: 20,
    backgroundColor: '#E1E9EE',
    borderRadius: 4,
    marginBottom: 6,
  },
  skeletonLineShort: {
    width: '60%',
    height: 20,
    backgroundColor: '#E1E9EE',
    borderRadius: 4,
  },
});
