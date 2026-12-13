import { Text, View } from "nsh";
import { VergeConfig } from "clash-verge-native";

export default function AboutPage() {
  return (
    <View
      class="flex-1"
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingRight: "env(safe-area-inset-right)",
        paddingBottom: "env(safe-area-inset-bottom)",
        paddingLeft: "env(safe-area-inset-left)",
        padding: 24,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text class="text-3xl font-bold mb-4">Clash Verge NSH</Text>
      <Text class="text-lg mb-2">Version: {VergeConfig.version()}</Text>
      <Text class="text-sm text-gray-600">
        Native UI PoC built with NSH (Native Shell)
      </Text>
      <Text class="text-sm text-gray-600 mt-4">
        Phase 1: Settings (Language, Theme, Tray) + About
      </Text>
    </View>
  );
}
