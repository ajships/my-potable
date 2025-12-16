import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { ThemedText } from './themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type CircleChartProps = {
  percentage: number;
  size?: number;
  strokeWidth?: number;
};

export function CircleChart({ percentage, size = 280, strokeWidth = 20 }: CircleChartProps) {
  const progress = useSharedValue(0);
  const textOpacity = useSharedValue(0);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const iconColor = useThemeColor({}, 'icon');

  useEffect(() => {
    progress.value = withSpring(percentage / 100, {
      damping: 15,
      stiffness: 100,
    });
    textOpacity.value = withTiming(1, { duration: 800 });
  }, [percentage]);

  const animatedCircleProps = useAnimatedProps(() => {
    const strokeDashoffset = circumference * (1 - progress.value);
    return {
      strokeDashoffset,
    };
  });

  const animatedTextProps = useAnimatedProps(() => {
    return {
      opacity: textOpacity.value,
    };
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} style={styles.svg}>
        {/* Background circle */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={iconColor}
          strokeWidth={strokeWidth}
          fill="none"
          opacity={0.15}
        />
        {/* Progress circle */}
        <AnimatedCircle
          cx={center}
          cy={center}
          r={radius}
          stroke={tintColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
          animatedProps={animatedCircleProps}
        />
      </Svg>
      <Animated.View
        style={[
          styles.textContainer,
          { width: size, height: size },
          animatedTextProps,
        ]}>
        <ThemedText style={[styles.percentage, { color: textColor }]}>
          {Math.round(percentage)}%
        </ThemedText>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  svg: {
    position: 'absolute',
  },
  textContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  percentage: {
    fontSize: 64,
    fontWeight: '700',
    letterSpacing: -2,
  },
});

