import { BlurView } from "expo-blur";
import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useColors } from "@/hooks/useColors";
import { useAuthStore } from "@/store/authStore";

interface AuthModalProps {
  visible: boolean;
  onClose: () => void;
}

export function AuthModal({ visible, onClose }: AuthModalProps) {
  const colors = useColors();
  const login = useAuthStore((s) => s.login);

  const handleSignIn = () => {
    login();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.backdrop}>
        {/* Glassmorphic card */}
        <View style={[styles.card, { borderColor: colors.border }]}>
          {Platform.OS === "ios" ? (
            <BlurView intensity={60} tint="dark" style={StyleSheet.absoluteFill} />
          ) : (
            <View style={[StyleSheet.absoluteFill, styles.androidBlur, { backgroundColor: colors.card }]} />
          )}

          {/* Content */}
          <View style={styles.content}>
            {/* Close button */}
            <TouchableOpacity style={styles.closeBtn} onPress={onClose} hitSlop={12}>
              <Feather name="x" size={18} color={colors.mutedForeground} />
            </TouchableOpacity>

            {/* Lock icon */}
            <View style={[styles.iconRing, { borderColor: "#2596be33", backgroundColor: "#2596be15" }]}>
              <Feather name="lock" size={24} color="#2596be" />
            </View>

            <Text style={[styles.title, { color: colors.foreground }]}>
              Sign in to GAKI Studio
            </Text>

            <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
              You must be logged in to connect to your desktop stream.
            </Text>

            {/* Sign In button */}
            <TouchableOpacity
              style={styles.signInBtn}
              onPress={handleSignIn}
              activeOpacity={0.85}
            >
              <Text style={styles.signInText}>Sign In</Text>
            </TouchableOpacity>

            {/* Cancel */}
            <TouchableOpacity onPress={onClose} activeOpacity={0.7} style={styles.cancelBtn}>
              <Text style={[styles.cancelText, { color: colors.mutedForeground }]}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  card: {
    width: "100%",
    borderRadius: 24,
    borderWidth: 1,
    overflow: "hidden",
  },
  androidBlur: {
    opacity: 0.97,
  },
  content: {
    padding: 28,
    alignItems: "center",
    gap: 14,
  },
  closeBtn: {
    alignSelf: "flex-end",
    padding: 4,
    marginBottom: 4,
  },
  iconRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 21,
    paddingHorizontal: 8,
  },
  signInBtn: {
    marginTop: 8,
    width: "100%",
    paddingVertical: 16,
    borderRadius: 40,
    backgroundColor: "#2596be",
    alignItems: "center",
  },
  signInText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1.2,
  },
  cancelBtn: {
    paddingVertical: 4,
  },
  cancelText: {
    fontSize: 14,
    fontWeight: "500",
  },
});
