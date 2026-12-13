import { mount, signal, Text, View } from "nsh";
import { Window } from "nsh/desktop";
import SettingsPage from "./src/SettingsPage";
import AboutPage from "./src/AboutPage";

// Navigation state
const currentPage = signal<string>("settings");

function NavButton(props: { label: string; page: string }) {
  const isActive = () => currentPage() === props.page;
  
  return (
    <View
      style={{
        paddingHorizontal: 16,
        paddingVertical: 10,
        cursor: "pointer",
        backgroundColor: isActive() ? "rgb(59, 130, 246)" : "transparent",
        borderRadius: 6,
      }}
      onPress={() => currentPage.set(props.page)}
    >
      <Text
        style={{
          fontSize: 14,
          fontWeight: isActive() ? "600" : "400",
          color: isActive() ? "white" : "rgb(75, 85, 99)",
        }}
      >
        {props.label}
      </Text>
    </View>
  );
}

function Navigation() {
  return (
    <View
      style={{
        height: 56,
        backgroundColor: "white",
        borderBottomWidth: 1,
        borderBottomColor: "rgb(229, 231, 235)",
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        gap: 4,
      }}
    >
      <NavButton label="Home" page="home" />
      <NavButton label="Proxies" page="proxies" />
      <NavButton label="Profiles" page="profiles" />
      <NavButton label="Connections" page="connections" />
      <NavButton label="Rules" page="rules" />
      <NavButton label="Logs" page="logs" />
      <NavButton label="Settings" page="settings" />
      <NavButton label="About" page="about" />
    </View>
  );
}

function PageRouter() {
  const page = currentPage();
  
  switch (page) {
    case "settings":
      return <SettingsPage />;
    case "about":
      return <AboutPage />;
    case "home":
      return <PlaceholderPage title="Home" subtitle="Dashboard coming soon" />;
    case "proxies":
      return <PlaceholderPage title="Proxies" subtitle="Proxy selector coming soon" />;
    case "profiles":
      return <PlaceholderPage title="Profiles" subtitle="Profile manager coming soon" />;
    case "connections":
      return <PlaceholderPage title="Connections" subtitle="Connection tracker coming soon" />;
    case "rules":
      return <PlaceholderPage title="Rules" subtitle="Implementation in progress by subagent" />;
    case "logs":
      return <PlaceholderPage title="Logs" subtitle="Implementation in progress by subagent" />;
    default:
      return <PlaceholderPage title="404" subtitle="Page not found" />;
  }
}

function PlaceholderPage(props: { title: string; subtitle: string }) {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgb(249, 250, 251)",
      }}
    >
      <Text
        style={{
          fontSize: 32,
          fontWeight: "700",
          color: "rgb(17, 24, 39)",
          marginBottom: 12,
        }}
      >
        {props.title}
      </Text>
      <Text
        style={{
          fontSize: 16,
          color: "rgb(107, 114, 128)",
        }}
      >
        {props.subtitle}
      </Text>
    </View>
  );
}

mount(() => (
  <Window
    id="main"
    title="Clash Verge NSH"
    defaultSize={{ width: 1100, height: 750 }}
    minSize={{ width: 800, height: 600 }}
  >
    <View style={{ flex: 1, flexDirection: "column" }}>
      <Navigation />
      <PageRouter />
    </View>
  </Window>
));
