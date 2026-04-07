import { BlurView } from "expo-blur";
import { X } from "lucide-react-native";
import React from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useAuthStore } from "@/store/authStore";

export function AuthModal() {
  const isAuthModalVisible = useAuthStore((s) => s.isAuthModalVisible);
  const setAuthModalVisible = useAuthStore((s) => s.setAuthModalVisible);
  const login = useAuthStore((s) => s.login);

  const handleClose = () => setAuthModalVisible(false);

  const handleContinue = () => {
    login();
    setAuthModalVisible(false);
  };

  return (
    <Modal
      visible={isAuthModalVisible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
      statusBarTranslucent
    >
      {/* Full-screen blur backdrop */}
      <BlurView intensity={70} tint="dark" style={StyleSheet.absoluteFill} />

      <View style={styles.backdrop}>
        {/* Card */}
        <View style={styles.card}>
          {/* Close button */}
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={handleClose}
            hitSlop={16}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <X size={18} color="rgba(255,255,255,0.4)" strokeWidth={2} />
          </TouchableOpacity>

          {/* Typography */}
          <Text style={styles.title}>Welcome</Text>
          <Text style={styles.subtitle}>
            Sign in to access your stream.
          </Text>

          {/* Continue button */}
          <TouchableOpacity
            style={styles.continueBtn}
            onPress={handleContinue}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Continue"
          >
            <Text style={styles.continueText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  card: {
    width: "100%",
    backgroundColor: "rgba(10,10,10,0.92)",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    padding: 32,
    alignItems: "center",
    gap: 12,
  },
  closeBtn: {
    position: "absolute",
    top: 18,
    right: 18,
    padding: 4,
  },
  title: {
    marginTop: 8,
    fontSize: 34,
    fontWeight: "300",
    color: "#ffffff",
    letterSpacing: 0.5,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "rgba(255,255,255,0.45)",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 8,
  },
  continueBtn: {
    marginTop: 8,
    width: "100%",
    paddingVertical: 17,
    borderRadius: 40,
    backgroundColor: "#2596be",
    alignItems: "center",
  },
  continueText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: 0.8,
  },
});
