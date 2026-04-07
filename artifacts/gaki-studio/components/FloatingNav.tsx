import { BlurView } from "expo-blur";
import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

interface FloatingNavProps {
  activeTab: "home" | "vault" | "settings";
  onTabPress: (tab: "home" | "vault" | "settings") => void;
}

export function FloatingNav({ activeTab, onTabPress }: FloatingNavProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();

  const bottomOffset = Platform.OS === "web" ? 34 : insets.bottom;
  const navBottom = bottomOffset + 16;

  const iconColor = (tab: string) =>
    activeTab === tab ? colors.primary : colors.mutedForeground;

  return (
    <View style={[styles.wrapper, { bottom: navBottom }]}>
      <BlurView
        intensity={40}
        tint={colorScheme === "dark" ? "dark" : "light"}
        style={[
          styles.pill,
          { borderColor: colors.border },
        ]}
      >
        {/* Left side — Home + Vault */}
        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabPress("home")}
          accessibilityRole="button"
          accessibilityLabel="Home"
        >
          <Feather name="home" size={22} color={iconColor("home")} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabPress("vault")}
          accessibilityRole="button"
          accessibilityLabel="Vault"
        >
          <Feather name="archive" size={22} color={iconColor("vault")} />
        </TouchableOpacity>

        {/* Center spacer — 80px transparent gap for ActionButton breakout */}
        <View style={styles.centerSpacer} />

        {/* Right side — empty slot + Settings */}
        <View style={styles.tab} />

        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabPress("settings")}
          accessibilityRole="button"
          accessibilityLabel="Settings"
        >
          <Feather name="settings" size={22} color={iconColor("settings")} />
        </TouchableOpacity>
      </BlurView>
    </View>
  );
}

export const NAV_HEIGHT = 64;
export const NAV_CENTER_SPACER = 80;

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 24,
    right: 24,
    alignItems: "center",
  },
  pill: {
    width: "100%",
    height: NAV_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 40,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
    paddingHorizontal: 8,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
  },
  centerSpacer: {
    width: NAV_CENTER_SPACER,
  },
});
