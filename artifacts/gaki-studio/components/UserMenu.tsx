import { BlurView } from "expo-blur";
import { Image } from "expo-image";
import { LogOut, User } from "lucide-react-native";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useAuthStore } from "@/store/authStore";

export function UserMenu() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const setAuthModalVisible = useAuthStore((s) => s.setAuthModalVisible);
  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  if (!isAuthenticated) {
    return (
      <TouchableOpacity
        style={styles.signInPill}
        onPress={() => setAuthModalVisible(true)}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel="Sign In"
      >
        <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
        <Text style={styles.signInText}>Sign In</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.avatarWrapper}>
      <TouchableOpacity
        style={styles.avatar}
        onPress={() => setDropdownOpen((v) => !v)}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel="User menu"
      >
        {user?.avatarUrl ? (
          <Image
            source={{ uri: user.avatarUrl }}
            style={styles.avatarImage}
            contentFit="cover"
          />
        ) : (
          <User size={18} color="#ffffff" strokeWidth={1.5} />
        )}
      </TouchableOpacity>

      {dropdownOpen && (
        <View style={styles.dropdown}>
          {user && (
            <View style={styles.dropdownHeader}>
              <Text style={styles.dropdownName} numberOfLines={1}>{user.name}</Text>
              <Text style={styles.dropdownEmail} numberOfLines={1}>{user.email}</Text>
            </View>
          )}
          <View style={styles.dropdownDivider} />
          <TouchableOpacity
            style={styles.dropdownItem}
            onPress={() => {
              logout();
              setDropdownOpen(false);
            }}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Log Out"
          >
            <LogOut size={14} color="#ef4444" strokeWidth={2} />
            <Text style={styles.dropdownItemText}>Log Out</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  signInPill: {
    overflow: "hidden",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  signInText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  avatarWrapper: {
    alignItems: "flex-end",
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(37,150,190,0.2)",
    borderWidth: 1.5,
    borderColor: "#2596be",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImage: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },
  dropdown: {
    position: "absolute",
    top: 46,
    right: 0,
    backgroundColor: "rgba(10,10,10,0.96)",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    overflow: "hidden",
    minWidth: 160,
    zIndex: 200,
  },
  dropdownHeader: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 2,
  },
  dropdownName: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "600",
  },
  dropdownEmail: {
    color: "rgba(255,255,255,0.4)",
    fontSize: 11,
  },
  dropdownDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 13,
    paddingHorizontal: 16,
  },
  dropdownItemText: {
    color: "#ef4444",
    fontSize: 14,
    fontWeight: "500",
  },
});
