import { BlurView } from "expo-blur";
import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import { X, Mail, Lock, Eye, EyeOff, Apple } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useAuthStore } from "@/store/authStore";

WebBrowser.maybeCompleteAuthSession();

const BLUE = "#2596be";
const WEB_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
const IOS_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
const ANDROID_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID;
const HAS_GOOGLE_CONFIG = !!WEB_CLIENT_ID;

/* ─── Google OAuth inner component ─────────────────────────── */
function GoogleButton({ loading, onPress }: { loading: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity
      style={styles.socialBtn}
      onPress={onPress}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel="Continue with Google"
    >
      {loading ? (
        <ActivityIndicator size="small" color="#1a1a1a" />
      ) : (
        <>
          <View style={styles.googleG}>
            <Text style={styles.googleGText}>G</Text>
          </View>
          <Text style={styles.socialBtnText}>Continue with Google</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

function GoogleSignIn({ mode }: { mode: "signin" | "signup" }) {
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
      fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((r) => r.json())
        .then((p) => {
          login({ name: p.name ?? "User", email: p.email ?? "", avatarUrl: p.picture ?? "" });
          setAuthModalVisible(false);
        })
        .catch(() => setError("Could not fetch profile."))
        .finally(() => setLoading(false));
    } else if (response?.type === "error") {
      setError("Google sign-in failed.");
    }
  }, [response]);

  return (
    <>
      {error && <Text style={styles.errorText}>{error}</Text>}
      <GoogleButton
        loading={loading}
        onPress={() => { setError(null); promptAsync(); }}
      />
    </>
  );
}

/* ─── Apple button (placeholder — requires native build) ────── */
function AppleButton() {
  return (
    <TouchableOpacity
      style={[styles.socialBtn, styles.appleBtn]}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel="Continue with Apple"
    >
      <Apple size={18} color="#fff" strokeWidth={2} />
      <Text style={[styles.socialBtnText, { color: "#fff" }]}>Continue with Apple</Text>
    </TouchableOpacity>
  );
}

/* ─── Main modal ─────────────────────────────────────────────── */
export function AuthModal() {
  const isAuthModalVisible = useAuthStore((s) => s.isAuthModalVisible);
  const setAuthModalVisible = useAuthStore((s) => s.setAuthModalVisible);
  const login = useAuthStore((s) => s.login);

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);

  const handleClose = () => {
    setAuthModalVisible(false);
    setEmailError(null);
  };

  const handleEmailAuth = () => {
    if (!email.trim()) { setEmailError("Email is required."); return; }
    if (!password.trim()) { setEmailError("Password is required."); return; }
    if (mode === "signup" && !name.trim()) { setEmailError("Name is required."); return; }

    setEmailLoading(true);
    setEmailError(null);

    setTimeout(() => {
      login({
        name: mode === "signup" ? name.trim() : email.split("@")[0],
        email: email.trim(),
        avatarUrl: "",
      });
      setAuthModalVisible(false);
      setEmailLoading(false);
    }, 800);
  };

  const switchMode = (m: "signin" | "signup") => {
    setMode(m);
    setEmailError(null);
    setEmail("");
    setPassword("");
    setName("");
  };

  return (
    <Modal
      visible={isAuthModalVisible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
      statusBarTranslucent
    >
      <BlurView intensity={60} tint="dark" style={StyleSheet.absoluteFill} />

      <KeyboardAvoidingView
        style={styles.kav}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.backdrop}>
          <View style={styles.card}>
            {/* Drag handle */}
            <View style={styles.handle} />

            {/* Close */}
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={handleClose}
              hitSlop={16}
              accessibilityRole="button"
              accessibilityLabel="Close"
            >
              <X size={18} color="rgba(255,255,255,0.35)" strokeWidth={2} />
            </TouchableOpacity>

            <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
              {/* Mode toggle */}
              <View style={styles.tabs}>
                <TouchableOpacity
                  style={[styles.tabBtn, mode === "signin" && styles.tabBtnActive]}
                  onPress={() => switchMode("signin")}
                >
                  <Text style={[styles.tabText, mode === "signin" && styles.tabTextActive]}>
                    Sign In
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.tabBtn, mode === "signup" && styles.tabBtnActive]}
                  onPress={() => switchMode("signup")}
                >
                  <Text style={[styles.tabText, mode === "signup" && styles.tabTextActive]}>
                    Create Account
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Form */}
              <View style={styles.form}>
                {mode === "signup" && (
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.input}
                      placeholder="Full name"
                      placeholderTextColor="rgba(255,255,255,0.3)"
                      value={name}
                      onChangeText={setName}
                      autoCapitalize="words"
                      returnKeyType="next"
                    />
                  </View>
                )}

                <View style={styles.inputWrapper}>
                  <Mail size={16} color="rgba(255,255,255,0.35)" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Email address"
                    placeholderTextColor="rgba(255,255,255,0.3)"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    returnKeyType="next"
                  />
                </View>

                <View style={styles.inputWrapper}>
                  <Lock size={16} color="rgba(255,255,255,0.35)" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="rgba(255,255,255,0.3)"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    returnKeyType="done"
                    onSubmitEditing={handleEmailAuth}
                  />
                  <TouchableOpacity onPress={() => setShowPassword((v) => !v)} hitSlop={8}>
                    {showPassword
                      ? <EyeOff size={16} color="rgba(255,255,255,0.35)" />
                      : <Eye size={16} color="rgba(255,255,255,0.35)" />
                    }
                  </TouchableOpacity>
                </View>

                {emailError && <Text style={styles.errorText}>{emailError}</Text>}

                <TouchableOpacity
                  style={[styles.primaryBtn, emailLoading && { opacity: 0.7 }]}
                  onPress={handleEmailAuth}
                  activeOpacity={0.85}
                  disabled={emailLoading}
                >
                  {emailLoading ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text style={styles.primaryBtnText}>
                      {mode === "signin" ? "Sign In" : "Create Account"}
                    </Text>
                  )}
                </TouchableOpacity>

                {mode === "signin" && (
                  <TouchableOpacity style={styles.forgotBtn}>
                    <Text style={styles.forgotText}>Forgot password?</Text>
                  </TouchableOpacity>
                )}
              </View>

              {/* Divider */}
              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or continue with</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Social buttons */}
              <View style={styles.socialGroup}>
                {HAS_GOOGLE_CONFIG ? (
                  <GoogleSignIn mode={mode} />
                ) : (
                  <GoogleButton loading={false} onPress={() => {}} />
                )}
                <AppleButton />
              </View>

              <Text style={styles.terms}>
                By continuing you agree to our{" "}
                <Text style={styles.termsLink}>Terms</Text> &{" "}
                <Text style={styles.termsLink}>Privacy Policy</Text>.
              </Text>
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  kav: { flex: 1 },
  backdrop: {
    flex: 1,
    justifyContent: "flex-end",
  },
  card: {
    backgroundColor: "#111114",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    paddingTop: 12,
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === "ios" ? 40 : 28,
    maxHeight: "90%",
  },
  handle: {
    alignSelf: "center",
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.15)",
    marginBottom: 20,
  },
  closeBtn: {
    position: "absolute",
    top: 20,
    right: 20,
    padding: 4,
  },
  /* ── Tabs ── */
  tabs: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 14,
    padding: 4,
    marginBottom: 28,
    marginTop: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 11,
    alignItems: "center",
  },
  tabBtnActive: {
    backgroundColor: BLUE,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "rgba(255,255,255,0.45)",
  },
  tabTextActive: {
    color: "#fff",
  },
  /* ── Form ── */
  form: { gap: 12 },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    paddingHorizontal: 16,
    height: 52,
    gap: 10,
  },
  inputIcon: {},
  input: {
    flex: 1,
    color: "#fff",
    fontSize: 15,
    height: "100%",
  },
  errorText: {
    fontSize: 13,
    color: "#ef4444",
    marginTop: -4,
  },
  primaryBtn: {
    height: 52,
    borderRadius: 14,
    backgroundColor: BLUE,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  primaryBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  forgotBtn: {
    alignItems: "center",
    paddingVertical: 4,
  },
  forgotText: {
    color: "rgba(255,255,255,0.35)",
    fontSize: 13,
  },
  /* ── Divider ── */
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  dividerText: {
    color: "rgba(255,255,255,0.3)",
    fontSize: 12,
    letterSpacing: 0.3,
  },
  /* ── Social ── */
  socialGroup: { gap: 12 },
  socialBtn: {
    height: 52,
    borderRadius: 14,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  appleBtn: {
    backgroundColor: "#000",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  googleG: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#4285F4",
    alignItems: "center",
    justifyContent: "center",
  },
  googleGText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
    lineHeight: 14,
  },
  socialBtnText: {
    color: "#1a1a1a",
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  /* ── Terms ── */
  terms: {
    textAlign: "center",
    color: "rgba(255,255,255,0.2)",
    fontSize: 11,
    marginTop: 20,
    lineHeight: 18,
  },
  termsLink: {
    color: "rgba(255,255,255,0.4)",
    textDecorationLine: "underline",
  },
});
