import { signal, Text, View } from "nsh";

// Mock data for PoC - will be replaced with real Clash API calls
const mockRules = [
  { type: "DOMAIN-SUFFIX", payload: "google.com", proxy: "Proxy" },
  { type: "DOMAIN-SUFFIX", payload: "github.com", proxy: "Proxy" },
  { type: "DOMAIN-KEYWORD", payload: "google", proxy: "Proxy" },
  { type: "IP-CIDR", payload: "127.0.0.0/8", proxy: "DIRECT" },
  { type: "IP-CIDR", payload: "192.168.0.0/16", proxy: "DIRECT" },
  { type: "GEOIP", payload: "CN", proxy: "DIRECT" },
  { type: "DOMAIN-SUFFIX", payload: "advertisement.com", proxy: "REJECT" },
  { type: "MATCH", payload: "", proxy: "Proxy" },
];

// Color mapping for proxy names
const COLORS = [
  "rgb(59, 130, 246)",   // blue
  "rgb(139, 92, 246)",   // purple
  "rgb(14, 165, 233)",   // sky
  "rgb(234, 179, 8)",    // yellow
  "rgb(34, 197, 94)",    // green
];

function parseColor(text: string): string {
  if (text === "REJECT" || text === "REJECT-DROP") return "rgb(239, 68, 68)";
  if (text === "DIRECT") return "rgb(17, 24, 39)";
  
  let sum = 0;
  for (let i = 0; i < text.length; i++) {
    sum += text.charCodeAt(i);
  }
  return COLORS[sum % COLORS.length];
}

function RuleItem(props: { rule: any; lineNo: number }) {
  const { rule, lineNo } = props;
  
  return (
    <View
      style={{
        flexDirection: "row",
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: "rgb(229, 231, 235)",
        minHeight: 50,
      }}
    >
      {/* Line number */}
      <Text
        style={{
          color: "rgb(107, 114, 128)",
          fontSize: 14,
          minWidth: 40,
          textAlign: "center",
          marginRight: 18,
        }}
      >
        {lineNo}
      </Text>
      
      {/* Rule content */}
      <View style={{ flex: 1 }}>
        {/* Payload */}
        <Text
          style={{
            fontSize: 15,
            fontWeight: "500",
            color: "rgb(17, 24, 39)",
            marginBottom: 4,
          }}
        >
          {rule.payload || "-"}
        </Text>
        
        {/* Type and Proxy */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text
            style={{
              fontSize: 13,
              color: "rgb(107, 114, 128)",
              minWidth: 140,
              marginRight: 24,
            }}
          >
            {rule.type}
          </Text>
          <Text
            style={{
              fontSize: 13,
              fontWeight: "500",
              color: parseColor(rule.proxy),
            }}
          >
            {rule.proxy}
          </Text>
        </View>
      </View>
    </View>
  );
}

export default function RulesPage() {
  const searchText = signal("");
  const rules = signal(mockRules);
  
  const filteredRules = () => {
    const search = searchText().toLowerCase();
    if (!search) return rules();
    return rules().filter((r) =>
      (r.payload || "").toLowerCase().includes(search)
    );
  };
  
  return (
    <View style={{ flex: 1, backgroundColor: "rgb(249, 250, 251)" }}>
      {/* Header */}
      <View
        style={{
          height: 56,
          backgroundColor: "white",
          borderBottomWidth: 1,
          borderBottomColor: "rgb(229, 231, 235)",
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          gap: 12,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: "rgb(17, 24, 39)",
            flex: 1,
          }}
        >
          Rules
        </Text>
        
        {/* Search box */}
        <View
          style={{
            flex: 1,
            maxWidth: 300,
            height: 36,
            backgroundColor: "rgb(249, 250, 251)",
            borderWidth: 1,
            borderColor: "rgb(209, 213, 219)",
            borderRadius: 6,
            paddingHorizontal: 12,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 14,
              color: "rgb(107, 114, 128)",
              flex: 1,
            }}
          >
            {searchText() || "Search rules..."}
          </Text>
        </View>
      </View>
      
      {/* Rules list */}
      <View style={{ flex: 1 }}>
        {filteredRules().length > 0 ? (
          filteredRules().map((rule, index) => (
            <RuleItem rule={rule} lineNo={index + 1} />
          ))
        ) : (
          <View
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              paddingVertical: 60,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                color: "rgb(156, 163, 175)",
              }}
            >
              No rules found
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
