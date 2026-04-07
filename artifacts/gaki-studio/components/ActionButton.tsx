import * as Haptics from "expo-haptics";
import React, { useRef } from "react";
import {
  Animated,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { useStreamStore } from "@/store/streamStore";
import { NAV_HEIGHT } from "./FloatingNav";

const BUTTON_SIZE = 72;
const BOTTOM_INSET_EXTRA = 16;

export function ActionButton() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { state, toggle } = useStreamStore();

  const isLive = state === "desktop_live";
  const scale = useRef(new Animated.Value(1)).current;

  const bottomOffset = Platform.OS === "web" ? 34 : insets.bottom;
  const buttonBottom = bottomOffset + BOTTOM_INSET_EXTRA + NAV_HEIGHT / 2 - BUTTON_SIZE / 2;

  const handlePress = async () => {
    Animated.sequence([
      Animated.timing(scale, { toValue: 0.9, duration: 80, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1, duration: 120, useNativeDriver: true }),
    ]).start();

    if (Platform.OS !== "web") {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }

    toggle();
  };

  const backgroundColor = isLive ? (colors.live ?? "#f97316") : colors.primary;
  const glowColor = isLive ? "rgba(249,115,22,0.45)" : "rgba(245,197,24,0.45)";
  const label = isLive ? "Take Over" : "Go Live";

  return (
    <View
      style={[
        styles.wrapper,
        { bottom: buttonBottom },
      ]}
    >
      <View
        style={[
          styles.glowRing,
          { boxShadow: `0 0 18px 6px ${glowColor}` } as object,
        ]}
      >
        <Animated.View style={{ transform: [{ scale }] }}>
          <TouchableOpacity
            onPress={handlePress}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel={label}
            style={[styles.button, { backgroundColor }]}
          >
            <Text style={[styles.label, { color: isLive ? "#fff" : "#000" }]}>
              {label}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    alignSelf: "center",
    zIndex: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  glowRing: {
    borderRadius: BUTTON_SIZE / 2,
    elevation: 12,
  },
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
    elevation: 10,
  },
  label: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.4,
    textAlign: "center",
    textTransform: "uppercase",
  },
});
