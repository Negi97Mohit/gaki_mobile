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
import { AuthModal } from "@/components/AuthModal";
import { FloatingNav } from "@/components/FloatingNav";
import { LiveIndicator } from "@/components/LiveIndicator";
import { TopBranding } from "@/components/TopBranding";
import { ViewfinderOverlay } from "@/components/ViewfinderOverlay";
import { useAuthStore } from "@/store/authStore";
import { useColors } from "@/hooks/useColors";

export default function StreamScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<"home" | "vault" | "settings">("home");
  const [permission, requestPermission] = useCameraPermissions();

  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const setAuthModalVisible = useAuthStore((s) => s.setAuthModalVisible);
  const logout = useAuthStore((s) => s.logout);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const handleUserPress = () => {
    if (isAuthenticated) {
      logout();
    } else {
      setAuthModalVisible(true);
    }
  };

  if (Platform.OS !== "web" && !permission) {
    return <View style={[styles.root, { backgroundColor: colors.background }]} />;
  }

  if (Platform.OS !== "web" && permission && !permission.granted) {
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

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <StatusBar style="light" hidden={false} />

      {Platform.OS !== "web" ? (
        <CameraView style={StyleSheet.absoluteFillObject} facing="front" />
      ) : (
        <View style={[StyleSheet.absoluteFillObject, styles.webFallback]}>
          <Text style={styles.webFallbackText}>Camera unavailable on Web</Text>
        </View>
      )}

      <View style={[StyleSheet.absoluteFillObject, styles.scrim]} />

      <ViewfinderOverlay />

      {/* Top row: branding + live indicator only */}
      <View style={[styles.topRow, { paddingTop: topPad + 12, pointerEvents: "box-none" }]}>
        <TopBranding />
        <View style={[styles.rightCluster, { pointerEvents: "box-none" }]}>
          <LiveIndicator />
        </View>
      </View>

      <FloatingNav
        activeTab={activeTab}
        onTabPress={setActiveTab}
        isAuthenticated={isAuthenticated}
        avatarUrl={user?.avatarUrl}
        onUserPress={handleUserPress}
      />

      <ActionButton />

      <AuthModal />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  permScreen: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 16,
  },
  permTitle: { fontSize: 20, fontWeight: "700", textAlign: "center" },
  permBody: { fontSize: 15, textAlign: "center", lineHeight: 22 },
  permBtn: { marginTop: 8, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 40 },
  permBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  webFallback: {
    backgroundColor: "#0f172a",
    alignItems: "center",
    justifyContent: "center",
  },
  webFallbackText: { color: "rgba(255,255,255,0.3)", fontSize: 14 },
  scrim: { backgroundColor: "rgba(0,0,0,0.20)" },
  topRow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 12,
    zIndex: 50,
  },
  rightCluster: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});
