import { useEffect, useMemo } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import Svg, { Circle } from "react-native-svg";

import { ThemedText } from "./themed-text";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type CircleChartProps = {
  percentage: number;
  phValue: number;
  tdsValue: number;
  size?: number;
  strokeWidth?: number;
};

function getColorForPercentage(percentage: number): string {
  if (percentage < 50) {
    return "#EF4444"; // red
  } else if (percentage < 80) {
    return "#F59E0B"; // yellow/amber
  } else {
    return "#10B981"; // green
  }
}

export function CircleChart({
  percentage,
  phValue,
  tdsValue,
  size = 280,
  strokeWidth = 20,
}: CircleChartProps) {
  const progress = useSharedValue(0);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  const ringColor = useMemo(
    () => getColorForPercentage(percentage),
    [percentage]
  );
  const percentageColor = useMemo(
    () => getColorForPercentage(percentage),
    [percentage]
  );

  useEffect(() => {
    progress.value = withSpring(percentage / 100, {
      damping: 15,
      stiffness: 100,
    });
  }, [percentage, progress]);

  const animatedCircleProps = useAnimatedProps(() => {
    const strokeDashoffset = circumference * (1 - progress.value);
    return {
      strokeDashoffset,
    };
  });

  return (
    <View style={styles.wrapper}>
      <View style={[styles.container, { width: size, height: size }]}>
        <Svg width={size} height={size} style={styles.svg}>
          {/* Background circle */}
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke="#E5E7EB"
            strokeWidth={strokeWidth}
            fill="none"
            opacity={0.3}
          />
          {/* Progress circle */}
          <AnimatedCircle
            cx={center}
            cy={center}
            r={radius}
            stroke={ringColor}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeLinecap="round"
            transform={`rotate(-90 ${center} ${center})`}
            animatedProps={animatedCircleProps}
          />
        </Svg>
        <View style={[styles.textContainer, { width: size, height: size }]}>
          <ThemedText style={[styles.percentage, { color: percentageColor }]}>
            {Math.round(percentage)}%
          </ThemedText>
        </View>
      </View>
      <View style={styles.readingsContainer}>
        <View style={styles.readingItem}>
          <ThemedText style={styles.readingLabel}>pH value reading:</ThemedText>
          <ThemedText style={[styles.readingValue, { color: "#1F2937" }]}>
            {phValue}
          </ThemedText>
        </View>
        <View style={styles.readingItem}>
          <ThemedText style={styles.readingLabel}>
            TDS value reading:
          </ThemedText>
          <ThemedText style={[styles.readingValue, { color: "#1F2937" }]}>
            {tdsValue} ppm
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "visible",
  },
  container: {
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
    overflow: "visible",
  },
  svg: {
    position: "absolute",
  },
  textContainer: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    overflow: "visible",
  },
  percentage: {
    fontSize: 64,
    fontWeight: "700",
    letterSpacing: -2,
    lineHeight: 72,
    includeFontPadding: false,
    textAlignVertical: "center",
  },
  readingsContainer: {
    marginTop: 48,
    gap: 20,
    width: "100%",
    paddingHorizontal: 32,
  },
  readingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 24,
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  readingLabel: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "500",
  },
  readingValue: {
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
