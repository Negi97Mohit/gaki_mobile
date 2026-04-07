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

const BLUE = "#2596be";
const INACTIVE = "rgba(255,255,255,0.35)";

interface FloatingNavProps {
  activeTab: "home" | "vault" | "settings";
  onTabPress: (tab: "home" | "vault" | "settings") => void;
}

function NavTab({
  icon,
  tab,
  activeTab,
  onPress,
  label,
}: {
  icon: React.ComponentProps<typeof Feather>["name"];
  tab: string;
  activeTab: string;
  onPress: () => void;
  label: string;
}) {
  const isActive = activeTab === tab;
  return (
    <TouchableOpacity
      style={styles.tab}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Feather name={icon} size={22} color={isActive ? BLUE : INACTIVE} />
      {isActive && <View style={styles.underline} />}
    </TouchableOpacity>
  );
}

export function FloatingNav({ activeTab, onTabPress }: FloatingNavProps) {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();

  const bottomOffset = Platform.OS === "web" ? 34 : insets.bottom;
  const navBottom = bottomOffset + 16;

  return (
    <View style={[styles.wrapper, { bottom: navBottom }]}>
      <BlurView
        intensity={40}
        tint={colorScheme === "dark" ? "dark" : "light"}
        style={[styles.pill, { borderColor: "rgba(37,150,190,0.35)" }]}
      >
        <NavTab icon="home" tab="home" activeTab={activeTab} onPress={() => onTabPress("home")} label="Home" />
        <NavTab icon="archive" tab="vault" activeTab={activeTab} onPress={() => onTabPress("vault")} label="Vault" />

        <View style={styles.centerSpacer} />

        <View style={styles.tab} />
        <NavTab icon="settings" tab="settings" activeTab={activeTab} onPress={() => onTabPress("settings")} label="Settings" />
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
    gap: 6,
  },
  underline: {
    width: 18,
    height: 2,
    borderRadius: 1,
    backgroundColor: BLUE,
  },
  centerSpacer: {
    width: NAV_CENTER_SPACER,
  },
});
