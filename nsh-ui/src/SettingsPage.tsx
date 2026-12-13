import { signal, Text, View } from "nsh";
import { ConfigStore } from "clash-verge-native";

const store = new ConfigStore();

const languageOptions = [
  { code: "en", label: "English" },
  { code: "zh", label: "简体中文" },
  { code: "zh-TW", label: "繁體中文" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
  { code: "ru", label: "Русский" },
];

const themeModeOptions = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const trayEventOptions = [
  { value: "main_window", label: "Show Main Window" },
  { value: "tray_menu", label: "Show Tray Menu" },
  { value: "system_proxy", label: "Toggle System Proxy" },
  { value: "tun_mode", label: "Toggle TUN Mode" },
  { value: "disable", label: "Disable" },
];

export default function SettingsPage() {
  const language = signal(store.language);
  const themeMode = signal(store.themeMode);
  const trayEvent = signal(store.trayEvent);
  const json = signal(store.toJson());

  const updateJson = () => {
    json.set(store.toJson());
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 32,
        backgroundColor: "rgb(249, 250, 251)",
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "700",
          marginBottom: 24,
          color: "rgb(17, 24, 39)",
        }}
      >
        Settings
      </Text>
      <Text
        style={{
          fontSize: 14,
          color: "rgb(107, 114, 128)",
          marginBottom: 32,
        }}
      >
        Phase 1 PoC - Basic Configuration
      </Text>

      {/* Language */}
      <View style={{ marginBottom: 32 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            marginBottom: 12,
            color: "rgb(55, 65, 81)",
          }}
        >
          Language
        </Text>
        <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
          {languageOptions.map((opt) => {
            const isSelected = language() === opt.code;
            return (
              <View
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 10,
                  borderRadius: 8,
                  borderWidth: 1.5,
                  backgroundColor: isSelected ? "rgb(59, 130, 246)" : "white",
                  borderColor: isSelected ? "rgb(59, 130, 246)" : "rgb(209, 213, 219)",
                  cursor: "pointer",
                  minWidth: 100,
                  alignItems: "center",
                }}
                onPress={() => {
                  store.language = opt.code;
                  language.set(opt.code);
                  updateJson();
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    color: isSelected ? "white" : "rgb(55, 65, 81)",
                    fontWeight: isSelected ? "600" : "400",
                  }}
                >
                  {opt.label}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Theme Mode */}
      <View style={{ marginBottom: 32 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            marginBottom: 12,
            color: "rgb(55, 65, 81)",
          }}
        >
          Theme Mode
        </Text>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {themeModeOptions.map((opt) => {
            const isSelected = themeMode() === opt.value;
            return (
              <View
                style={{
                  paddingHorizontal: 20,
                  paddingVertical: 10,
                  borderRadius: 8,
                  borderWidth: 1.5,
                  backgroundColor: isSelected ? "rgb(59, 130, 246)" : "white",
                  borderColor: isSelected ? "rgb(59, 130, 246)" : "rgb(209, 213, 219)",
                  cursor: "pointer",
                  flex: 1,
                  alignItems: "center",
                }}
                onPress={() => {
                  store.themeMode = opt.value;
                  themeMode.set(opt.value);
                  updateJson();
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    color: isSelected ? "white" : "rgb(55, 65, 81)",
                    fontWeight: isSelected ? "600" : "400",
                  }}
                >
                  {opt.label}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Tray Event */}
      <View style={{ marginBottom: 32 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            marginBottom: 12,
            color: "rgb(55, 65, 81)",
          }}
        >
          Tray Click Event
        </Text>
        <View style={{ gap: 8 }}>
          {trayEventOptions.map((opt) => {
            const isSelected = trayEvent() === opt.value;
            return (
              <View
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  borderRadius: 8,
                  borderWidth: 1.5,
                  backgroundColor: isSelected ? "rgb(59, 130, 246)" : "white",
                  borderColor: isSelected ? "rgb(59, 130, 246)" : "rgb(209, 213, 219)",
                  cursor: "pointer",
                }}
                onPress={() => {
                  store.trayEvent = opt.value;
                  trayEvent.set(opt.value);
                  updateJson();
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    color: isSelected ? "white" : "rgb(55, 65, 81)",
                    fontWeight: isSelected ? "600" : "400",
                  }}
                >
                  {opt.label}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Debug Info */}
      <View
        style={{
          marginTop: 24,
          padding: 16,
          backgroundColor: "rgb(243, 244, 246)",
          borderRadius: 8,
          borderWidth: 1,
          borderColor: "rgb(229, 231, 235)",
        }}
      >
        <Text
          style={{
            fontSize: 12,
            fontFamily: "monospace",
            color: "rgb(75, 85, 99)",
          }}
        >
          {json()}
        </Text>
      </View>
    </View>
  );
}
