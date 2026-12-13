import { signal, Text, View } from "nsh";

// Mock data for PoC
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

const COLORS = [
  "rgb(25, 118, 210)",    // primary (blue)
  "rgb(156, 39, 176)",    // secondary (purple)
  "rgb(3, 169, 244)",     // info (cyan)
  "rgb(237, 108, 2)",     // warning (orange)
  "rgb(46, 125, 50)",     // success (green)
];

function parseColor(text: string): string {
  if (text === "REJECT" || text === "REJECT-DROP") return "rgb(211, 47, 47)"; // error red
  if (text === "DIRECT") return "rgb(33, 33, 33)"; // text primary
  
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
        paddingVertical: 4,
        borderBottomWidth: 1,
        borderBottomColor: "rgb(224, 224, 224)", // var(--divider-color) in light mode
        height: 40,
        alignItems: "center",
      }}
    >
      {/* Line number */}
      <Text
        style={{
          color: "rgba(0, 0, 0, 0.6)", // text.secondary
          fontSize: 14,
          minWidth: 30,
          marginRight: 18,
          textAlign: "center",
          lineHeight: 32,
        }}
      >
        {lineNo}
      </Text>
      
      {/* Rule content */}
      <View style={{ flex: 1 }}>
        {/* Payload */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: "400",
            color: "rgba(0, 0, 0, 0.87)", // text.primary
          }}
        >
          {rule.payload || "-"}
        </Text>
        
        {/* Type and Proxy */}
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: -2 }}>
          <Text
            style={{
              fontSize: 14,
              color: "rgba(0, 0, 0, 0.6)", // text.secondary
              minWidth: 120,
              marginRight: 24,
            }}
          >
            {rule.type}
          </Text>
          <Text
            style={{
              fontSize: 14,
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
    <View style={{ flex: 1, flexDirection: "column", backgroundColor: "rgb(250, 250, 250)" }}>
      {/* Header (BasePage header) */}
      <View
        style={{
          flex: "0 0 58px",
          width: "100%",
          paddingHorizontal: 20,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottomWidth: 1,
          borderBottomColor: "rgb(224, 224, 224)", // var(--divider-color)
          backgroundColor: "white",
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: "rgba(0, 0, 0, 0.87)",
          }}
        >
          Rules
        </Text>
        
        {/* Provider Button placeholder */}
        <View
          style={{
            paddingHorizontal: 12,
            paddingVertical: 6,
            backgroundColor: "rgb(25, 118, 210)",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          <Text style={{ color: "white", fontSize: 14 }}>Provider</Text>
        </View>
      </View>
      
      {/* Content area */}
      <View style={{ flex: 1, backgroundColor: "white" }}>
        <View style={{ paddingHorizontal: 10, paddingVertical: 10 }}>
          {/* Search box */}
          <View
            style={{
              height: 36,
              paddingHorizontal: 10,
              paddingVertical: 5,
              backgroundColor: "white",
              borderWidth: 1,
              borderColor: "rgba(0, 0, 0, 0.23)",
              borderRadius: 4,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 16,
                color: "rgba(0, 0, 0, 0.6)",
                flex: 1,
              }}
            >
              {searchText() || "Filter"}
            </Text>
            {/* Search icons placeholder */}
            <Text style={{ fontSize: 12, color: "rgba(0, 0, 0, 0.38)" }}>
              [Aa] [Ab] [.*]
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
                  color: "rgba(0, 0, 0, 0.38)",
                }}
              >
                No Data
              </Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}
