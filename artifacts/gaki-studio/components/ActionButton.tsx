import * as Haptics from "expo-haptics";
import React, { useEffect, useState } from "react";
import { Image, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useStreamStore } from "@/store/streamStore";
import { useAuthStore } from "@/store/authStore";
import { AuthModal } from "./AuthModal";
import { NAV_HEIGHT } from "./FloatingNav";

const BUTTON_SIZE = 72;
const BOTTOM_INSET_EXTRA = 16;

export function ActionButton() {
  const insets = useSafeAreaInsets();
  const { state, toggle } = useStreamStore();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLive = state === "desktop_live";

  const [showAuthModal, setShowAuthModal] = useState(false);

  const pulseAnim = useSharedValue(1);

  useEffect(() => {
    if (isLive) {
      pulseAnim.value = withRepeat(
        withSequence(
          withTiming(1.15, { duration: 1000 }),
          withTiming(1, { duration: 1000 })
        ),
        -1,
        true
      );
    } else {
      pulseAnim.value = withTiming(1, { duration: 300 });
    }
  }, [isLive]);

  const animatedGlowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseAnim.value }],
    backgroundColor: isLive
      ? "rgba(37, 150, 190, 0.4)"
      : "rgba(245, 197, 24, 0.2)",
  }));

  const bottomOffset = Platform.OS === "web" ? 34 : insets.bottom;
  const buttonBottom = bottomOffset + BOTTOM_INSET_EXTRA + NAV_HEIGHT / 2 - BUTTON_SIZE / 2;

  const handlePress = async () => {
    if (Platform.OS !== "web") {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }

    // Auth gate — block stream toggle if not logged in
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }

    toggle();
  };

  const borderColor = isLive ? "#2596be" : "#474747";
  const labelColor = isLive ? "#2596be" : "#B8B8B8";

  return (
    <>
      <View style={[styles.wrapper, { bottom: buttonBottom }]}>
        {/* Animated pulsing background glow */}
        <Animated.View style={[styles.glow, animatedGlowStyle]} />

        {/* Sleek dark logo button */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handlePress}
          accessibilityRole="button"
          accessibilityLabel={isLive ? "Take Over" : "Go Live"}
          style={[styles.button, { borderColor }]}
        >
          <Image
            source={require("@/assets/images/icon.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* State label floating below */}
        <Text style={[styles.label, { color: labelColor }]}>
          {isLive ? "Take Over" : "Go Live"}
        </Text>
      </View>

      {/* Auth gate modal — rendered at root level to escape any clip containers */}
      <AuthModal
        visible={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </>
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
  glow: {
    position: "absolute",
    width: BUTTON_SIZE + 3,
    height: BUTTON_SIZE + 3,
    borderRadius: (BUTTON_SIZE + 3) / 2,
  },
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    backgroundColor: "#0a0a0a",
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
    elevation: 8,
  },
  logo: {
    width: 34,
    height: 34,
  },
  label: {
    position: "absolute",
    bottom: -22,
    fontSize: 10,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
});
