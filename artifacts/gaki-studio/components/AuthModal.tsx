import { BlurView } from "expo-blur";
import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import { X } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useAuthStore } from "@/store/authStore";

WebBrowser.maybeCompleteAuthSession();

const WEB_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
const IOS_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
const ANDROID_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID;
const HAS_GOOGLE_CONFIG = !!WEB_CLIENT_ID;

/**
 * Inner component that owns the Google OAuth hook.
 * Only rendered when client IDs are configured — avoids the invariant crash.
 */
function GoogleSignInButton() {
  const login = useAuthStore((s) => s.login);
  const setAuthModalVisible = useAuthStore((s) => s.setAuthModalVisible);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [request, response, promptAsync] = Google.useAuthRequest({
    webClientId: WEB_CLIENT_ID!,
    iosClientId: IOS_CLIENT_ID,
    androidClientId: ANDROID_CLIENT_ID,
  });

  useEffect(() => {
    if (response?.type === "success") {
      const token = response.authentication?.accessToken;
      if (!token) return;

      setLoading(true);
      setError(null);

      fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((r) => r.json())
        .then((profile) => {
          login({
            name: profile.name ?? "User",
            email: profile.email ?? "",
            avatarUrl: profile.picture ?? "",
          });
          setAuthModalVisible(false);
        })
        .catch(() => setError("Could not fetch profile. Please try again."))
        .finally(() => setLoading(false));
    } else if (response?.type === "error") {
      setError("Sign-in failed. Please try again.");
    }
  }, [response]);

  return (
    <>
      {error && <Text style={styles.errorText}>{error}</Text>}
      <TouchableOpacity
        style={[styles.googleBtn, (!request || loading) && styles.googleBtnDisabled]}
        onPress={() => {
          setError(null);
          promptAsync();
        }}
        activeOpacity={0.88}
        disabled={!request || loading}
        accessibilityRole="button"
        accessibilityLabel="Continue with Google"
      >
        {loading ? (
          <ActivityIndicator size="small" color="#1a1a1a" />
        ) : (
          <>
            <View style={styles.googleIconContainer}>
              <Text style={styles.googleIconText}>G</Text>
            </View>
            <Text style={styles.googleBtnText}>Continue with Google</Text>
          </>
        )}
      </TouchableOpacity>
    </>
  );
}

/** Placeholder button shown when no Google credentials are configured. */
function UnconfiguredButton() {
  return (
    <View style={[styles.googleBtn, styles.googleBtnDisabled]}>
      <View style={styles.googleIconContainer}>
        <Text style={styles.googleIconText}>G</Text>
      </View>
      <Text style={styles.googleBtnText}>Continue with Google</Text>
    </View>
  );
}

export function AuthModal() {
  const isAuthModalVisible = useAuthStore((s) => s.isAuthModalVisible);
  const setAuthModalVisible = useAuthStore((s) => s.setAuthModalVisible);

  const handleClose = () => setAuthModalVisible(false);

  return (
    <Modal
      visible={isAuthModalVisible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
      statusBarTranslucent
    >
      <BlurView intensity={70} tint="dark" style={StyleSheet.absoluteFill} />

      <View style={styles.backdrop}>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={handleClose}
            hitSlop={16}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <X size={18} color="rgba(255,255,255,0.4)" strokeWidth={2} />
          </TouchableOpacity>

          <Text style={styles.title}>Welcome</Text>
          <Text style={styles.subtitle}>Sign in to access your stream.</Text>

          {HAS_GOOGLE_CONFIG ? <GoogleSignInButton /> : <UnconfiguredButton />}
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
  errorText: {
    fontSize: 13,
    color: "#ef4444",
    textAlign: "center",
  },
  googleBtn: {
    marginTop: 8,
    width: "100%",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 40,
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  googleBtnDisabled: {
    opacity: 0.5,
  },
  googleIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#4285F4",
    alignItems: "center",
    justifyContent: "center",
  },
  googleIconText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 16,
  },
  googleBtnText: {
    color: "#1a1a1a",
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
});
