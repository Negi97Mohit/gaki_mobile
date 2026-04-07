import { Image } from "expo-image";
import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

export function TopBranding() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topOffset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.container, { paddingTop: topOffset + 12 }]}>
      <Image
        source={require("@/assets/images/icon.png")}
        style={styles.icon}
        contentFit="contain"
      />
      <Text style={[styles.title, { color: colors.primary }]}>GAKI Studio</Text>
      <View style={[styles.liveBadgeHidden]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 12,
    gap: 10,
  },
  icon: {
    width: 28,
    height: 28,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  liveBadgeHidden: {
    flex: 1,
  },
});
