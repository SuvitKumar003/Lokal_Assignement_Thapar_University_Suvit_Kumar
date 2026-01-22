import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import Slider from "@react-native-community/slider";
import { usePlayerStore } from "../../store/playerStore";
import { useThemeStore } from "../../store/themeStore";
import { Colors } from "../../constants/colors";
import { formatDuration } from "../../utils/formatTime";

export default function SeekBar() {
  const { isDark } = useThemeStore();
  const colors = isDark ? Colors.dark : Colors.light;

  const { position, duration, seekTo } = usePlayerStore();

  const [isSeeking, setIsSeeking] = useState(false);
  const [seekValue, setSeekValue] = useState(0);

  const max = useMemo(() => (duration > 0 ? duration : 1), [duration]);

  const sliderValue = isSeeking ? seekValue : position;

  return (
    <View style={styles.container}>
      <View style={styles.timeRow}>
        <Text style={[styles.timeText, { color: colors.textSecondary }]}>
          {formatDuration(sliderValue)}
        </Text>

        <Text style={[styles.timeText, { color: colors.textSecondary }]}>
          {formatDuration(duration)}
        </Text>
      </View>

      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={max}
        value={sliderValue}
        minimumTrackTintColor={colors.primary}
        maximumTrackTintColor={colors.border}
        thumbTintColor={colors.primary}
        onSlidingStart={() => {
          setIsSeeking(true);
          setSeekValue(position);
        }}
        onValueChange={(val) => {
          setSeekValue(val);
        }}
        onSlidingComplete={(val) => {
          setIsSeeking(false);
          seekTo(val);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  timeText: {
    fontSize: 12,
    minWidth: 45,
    textAlign: "center",
  },
  slider: {
    width: "100%",
    height: 30,
  },
});
