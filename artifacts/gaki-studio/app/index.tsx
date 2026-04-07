import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";

import { ActionButton } from "@/components/ActionButton";
import { FloatingNav } from "@/components/FloatingNav";
import { LiveIndicator } from "@/components/LiveIndicator";
import { TopBranding } from "@/components/TopBranding";
import { ViewfinderOverlay } from "@/components/ViewfinderOverlay";
import { useColors } from "@/hooks/useColors";

export default function StreamScreen() {
  const colors = useColors();
  const [activeTab, setActiveTab] = useState<"home" | "vault" | "settings">("home");

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <StatusBar style="light" hidden={false} />

      {/* Camera viewfinder grid overlay — full screen */}
      <ViewfinderOverlay />

      {/* Top branding row */}
      <View style={styles.topRow}>
        <TopBranding />
        <View style={styles.liveRow}>
          <LiveIndicator />
        </View>
      </View>

      {/* Floating navigation pill (BlurView) */}
      <FloatingNav activeTab={activeTab} onTabPress={setActiveTab} />

      {/* Breakout action button — rendered OUTSIDE the BlurView */}
      <ActionButton />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingRight: 20,
  },
  liveRow: {
    paddingTop: 60,
    paddingRight: 4,
  },
});
