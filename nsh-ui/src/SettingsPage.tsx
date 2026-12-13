import { signal, Text, View } from "nsh";
import { ConfigStore, VergeConfig } from "clash-verge-native";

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

  return (
    <View
      class="flex-1"
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingRight: "env(safe-area-inset-right)",
        paddingBottom: "env(safe-area-inset-bottom)",
        paddingLeft: "env(safe-area-inset-left)",
        padding: 24,
      }}
    >
      <Text class="text-2xl font-bold mb-6">Settings (Phase 1 PoC)</Text>

      {/* Language */}
      <View class="mb-6">
        <Text class="text-sm font-semibold mb-2">Language</Text>
        <View class="flex-row gap-2">
          {languageOptions.map((opt) => (
            <View
              class="px-3 py-2 rounded border cursor-pointer"
              style={{
                backgroundColor:
                  language() === opt.code ? "rgb(59, 130, 246)" : "transparent",
                borderColor: language() === opt.code ? "rgb(59, 130, 246)" : "rgb(209, 213, 219)",
              }}
              onPress={() => {
                store.language = opt.code;
                language.set(opt.code);
              }}
            >
              <Text
                class="text-sm"
                style={{
                  color: language() === opt.code ? "white" : "inherit",
                }}
              >
                {opt.label}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Theme Mode */}
      <View class="mb-6">
        <Text class="text-sm font-semibold mb-2">Theme Mode</Text>
        <View class="flex-row gap-2">
          {themeModeOptions.map((opt) => (
            <View
              class="px-3 py-2 rounded border cursor-pointer"
              style={{
                backgroundColor:
                  themeMode() === opt.value ? "rgb(59, 130, 246)" : "transparent",
                borderColor: themeMode() === opt.value ? "rgb(59, 130, 246)" : "rgb(209, 213, 219)",
              }}
              onPress={() => {
                store.themeMode = opt.value;
                themeMode.set(opt.value);
              }}
            >
              <Text
                class="text-sm"
                style={{
                  color: themeMode() === opt.value ? "white" : "inherit",
                }}
              >
                {opt.label}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Tray Event */}
      <View class="mb-6">
        <Text class="text-sm font-semibold mb-2">Tray Click Event</Text>
        <View class="flex-col gap-1">
          {trayEventOptions.map((opt) => (
            <View
              class="px-3 py-2 rounded border cursor-pointer"
              style={{
                backgroundColor:
                  trayEvent() === opt.value ? "rgb(59, 130, 246)" : "transparent",
                borderColor: trayEvent() === opt.value ? "rgb(59, 130, 246)" : "rgb(209, 213, 219)",
              }}
              onPress={() => {
                store.trayEvent = opt.value;
                trayEvent.set(opt.value);
              }}
            >
              <Text
                class="text-sm"
                style={{
                  color: trayEvent() === opt.value ? "white" : "inherit",
                }}
              >
                {opt.label}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Debug: show JSON */}
      <View class="mt-8 p-4 bg-gray-100 rounded">
        <Text class="text-xs font-mono">{store.toJson()}</Text>
      </View>
    </View>
  );
}
