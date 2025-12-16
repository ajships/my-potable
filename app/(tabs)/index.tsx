import { StyleSheet, View } from "react-native";

import { CircleChart } from "@/components/CircleChart";
import { calculatePotability } from "@/utils/potability";

export default function HomeScreen() {
  const phValue = 7.5;
  const tdsValue = 550;
  const percentage = calculatePotability(phValue, tdsValue);

  return (
    <View style={styles.container}>
      <CircleChart
        percentage={percentage}
        phValue={phValue}
        tdsValue={tdsValue}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    overflow: "visible",
  },
});
