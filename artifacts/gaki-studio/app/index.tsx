import { CameraView, useCameraPermissions } from "expo-camera";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ActionButton } from "@/components/ActionButton";
import { FloatingNav } from "@/components/FloatingNav";
import { LiveIndicator } from "@/components/LiveIndicator";
import { TopBranding } from "@/components/TopBranding";
import { ViewfinderOverlay } from "@/components/ViewfinderOverlay";
import { useColors } from "@/hooks/useColors";

export default function StreamScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<"home" | "vault" | "settings">("home");
  const [permission, requestPermission] = useCameraPermissions();

  // ── Permission loading state ──────────────────────────────────────────────
  if (Platform.OS !== "web" && !permission) {
    return <View style={[styles.root, { backgroundColor: colors.background }]} />;
  }

  // ── Permission request screen ─────────────────────────────────────────────
  if (Platform.OS !== "web" && permission && !permission.granted) {
    const topPad = insets.top + 20;
    return (
      <View style={[styles.root, styles.permScreen, { backgroundColor: colors.background }]}>
        <StatusBar style="light" />
        <Text style={[styles.permTitle, { color: colors.foreground }]}>
          Camera Access Required
        </Text>
        <Text style={[styles.permBody, { color: colors.mutedForeground }]}>
          GAKI Studio needs your camera to broadcast a live feed.
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          style={[styles.permBtn, { backgroundColor: "#2596be" }]}
          activeOpacity={0.85}
        >
          <Text style={styles.permBtnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ── Live camera shell ─────────────────────────────────────────────────────
  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <StatusBar style="light" hidden={false} />

      {/* Hardware camera layer (native only) */}
      {Platform.OS !== "web" ? (
        <CameraView
          style={StyleSheet.absoluteFillObject}
          facing="front"
        />
      ) : (
        /* Web fallback — dark slate placeholder */
        <View style={[StyleSheet.absoluteFillObject, styles.webFallback]}>
          <Text style={styles.webFallbackText}>Camera unavailable on Web</Text>
        </View>
      )}

      {/* Subtle darkening scrim so UI elements stay readable over bright feeds */}
      <View style={[StyleSheet.absoluteFillObject, styles.scrim]} />

      {/* Viewfinder grid overlay — rule-of-thirds + corner brackets */}
      <ViewfinderOverlay />

      {/* Top branding row */}
      <View style={styles.topRow}>
        <TopBranding />
        <View style={styles.liveWrapper}>
          <LiveIndicator />
        </View>
      </View>

      {/* Floating frosted-glass nav pill */}
      <FloatingNav activeTab={activeTab} onTabPress={setActiveTab} />

      {/* Breakout action button — outside BlurView overflow */}
      <ActionButton />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  // Permission screen
  permScreen: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 16,
  },
  permTitle: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },
  permBody: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
  permBtn: {
    marginTop: 8,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 40,
  },
  permBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  // Camera shell
  webFallback: {
    backgroundColor: "#0f172a",
    alignItems: "center",
    justifyContent: "center",
  },
  webFallbackText: {
    color: "rgba(255,255,255,0.3)",
    fontSize: 14,
  },
  scrim: {
    backgroundColor: "rgba(0,0,0,0.20)",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingRight: 20,
  },
  liveWrapper: {
    paddingTop: Platform.OS === "web" ? 77 : 60,
    paddingRight: 4,
  },
});
