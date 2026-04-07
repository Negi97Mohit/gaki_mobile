import React from "react";
import { StyleSheet, View } from "react-native";

import { useColors } from "@/hooks/useColors";

/**
 * Simulated camera viewfinder overlay.
 * Renders rule-of-thirds grid lines + corner bracket markers.
 */
export function ViewfinderOverlay() {
  const colors = useColors();
  const lineColor = colors.viewfinderLine ?? "rgba(255,255,255,0.12)";
  const bracketColor = colors.viewfinderBracket ?? "rgba(245,197,24,0.7)";

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      {/* Rule of thirds — 2 vertical lines */}
      <View
        style={[styles.lineV, styles.lineV1, { backgroundColor: lineColor }]}
      />
      <View
        style={[styles.lineV, styles.lineV2, { backgroundColor: lineColor }]}
      />

      {/* Rule of thirds — 2 horizontal lines */}
      <View
        style={[styles.lineH, styles.lineH1, { backgroundColor: lineColor }]}
      />
      <View
        style={[styles.lineH, styles.lineH2, { backgroundColor: lineColor }]}
      />

      {/* Corner brackets */}
      <CornerBracket position="topLeft" color={bracketColor} />
      <CornerBracket position="topRight" color={bracketColor} />
      <CornerBracket position="bottomLeft" color={bracketColor} />
      <CornerBracket position="bottomRight" color={bracketColor} />
    </View>
  );
}

type CornerPos = "topLeft" | "topRight" | "bottomLeft" | "bottomRight";

function CornerBracket({ position, color }: { position: CornerPos; color: string }) {
  const SIZE = 20;
  const THICKNESS = 2;
  const MARGIN = 18;

  const isTop = position.startsWith("top");
  const isLeft = position.endsWith("Left");

  const cornerStyle: Record<string, number | string> = {
    position: "absolute",
    width: SIZE,
    height: SIZE,
    ...(isTop ? { top: MARGIN } : { bottom: MARGIN }),
    ...(isLeft ? { left: MARGIN } : { right: MARGIN }),
  };

  const hLine = {
    position: "absolute" as const,
    width: SIZE,
    height: THICKNESS,
    backgroundColor: color,
    ...(isTop ? { top: 0 } : { bottom: 0 }),
    left: 0,
  };

  const vLine = {
    position: "absolute" as const,
    width: THICKNESS,
    height: SIZE,
    backgroundColor: color,
    top: 0,
    ...(isLeft ? { left: 0 } : { right: 0 }),
  };

  return (
    <View style={cornerStyle}>
      <View style={hLine} />
      <View style={vLine} />
    </View>
  );
}

const styles = StyleSheet.create({
  lineV: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: StyleSheet.hairlineWidth,
  },
  lineV1: {
    left: "33.33%",
  },
  lineV2: {
    left: "66.66%",
  },
  lineH: {
    position: "absolute",
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
  },
  lineH1: {
    top: "33.33%",
  },
  lineH2: {
    top: "66.66%",
  },
});
