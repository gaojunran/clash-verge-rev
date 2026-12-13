import { signal, Text, View } from "nsh";
import { LogStream } from "clash-verge-native";

type LogLevel = "all" | "debug" | "info" | "warning" | "error";
type SortOrder = "asc" | "desc";

interface LogEntry {
  type: string;
  payload: string;
  time?: string;
}

export default function LogsPage() {
  const logStream = new LogStream();
  const logs = signal<LogEntry[]>([]);
  const logLevel = signal<LogLevel>("all");
  const searchText = signal("");
  const isPlaying = signal(true);
  const sortOrder = signal<SortOrder>("asc");

  // Connect to WebSocket (using default port 9090)
  logStream.connect("ws://127.0.0.1:9090/logs?level=info");

  // Poll logs every 500ms
  setInterval(() => {
    const logsJson = logStream.logs;
    try {
      const parsed = JSON.parse(logsJson) as LogEntry[];
      logs.set(parsed);
    } catch {}
  }, 500);

  const togglePlay = () => {
    if (isPlaying()) {
      logStream.pause();
      isPlaying.set(false);
    } else {
      logStream.resume();
      isPlaying.set(true);
    }
  };

  const toggleSort = () => {
    sortOrder.set(sortOrder() === "asc" ? "desc" : "asc");
  };

  const clearLogs = () => {
    logStream.clear();
    logs.set([]);
  };

  const getFilteredLogs = (): LogEntry[] => {
    let filtered = logs();

    // Filter by level
    if (logLevel() !== "all") {
      const level = logLevel();
      filtered = filtered.filter((log) => {
        const type = log.type.toLowerCase();
        if (level === "warning") return type === "warn" || type === "warning";
        if (level === "error") return type === "err" || type === "error";
        return type === level;
      });
    }

    // Filter by search text
    const search = searchText().toLowerCase();
    if (search) {
      filtered = filtered.filter((log) => {
        const text = `${log.time || ""} ${log.type} ${log.payload}`.toLowerCase();
        return text.includes(search);
      });
    }

    // Sort
    if (sortOrder() === "desc") {
      filtered = [...filtered].reverse();
    }

    return filtered;
  };

  const getLevelColor = (type: string): string => {
    const lower = type.toLowerCase();
    if (lower === "debug") return "rgb(59, 130, 246)"; // blue
    if (lower === "info" || lower === "inf") return "rgb(34, 197, 94)"; // green
    if (lower === "warn" || lower === "warning") return "rgb(249, 115, 22)"; // orange
    if (lower === "err" || lower === "error") return "rgb(239, 68, 68)"; // red
    return "rgb(107, 114, 128)"; // gray
  };

  const filteredLogs = getFilteredLogs();

  return (
    <View style={{ flex: 1, backgroundColor: "rgb(249, 250, 251)" }}>
      {/* Header */}
      <View
        style={{
          height: 56,
          backgroundColor: "white",
          borderBottomWidth: 1,
          borderBottomColor: "rgb(229, 231, 235)",
          paddingHorizontal: 24,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "600",
            color: "rgb(17, 24, 39)",
          }}
        >
          Logs
        </Text>

        <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
          {/* Play/Pause Button */}
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: isPlaying() ? "rgb(239, 246, 255)" : "rgb(254, 243, 199)",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
            }}
            onPress={togglePlay}
          >
            <Text style={{ fontSize: 20 }}>{isPlaying() ? "⏸" : "▶"}</Text>
          </View>

          {/* Sort Button */}
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: "rgb(243, 244, 246)",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
            }}
            onPress={toggleSort}
          >
            <Text style={{ fontSize: 18 }}>
              {sortOrder() === "desc" ? "↓" : "↑"}
            </Text>
          </View>

          {/* Clear Button */}
          <View
            style={{
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 6,
              backgroundColor: "rgb(59, 130, 246)",
              cursor: "pointer",
            }}
            onPress={clearLogs}
          >
            <Text style={{ fontSize: 14, color: "white", fontWeight: "500" }}>
              Clear
            </Text>
          </View>
        </View>
      </View>

      {/* Filter Bar */}
      <View
        style={{
          height: 48,
          backgroundColor: "white",
          borderBottomWidth: 1,
          borderBottomColor: "rgb(229, 231, 235)",
          paddingHorizontal: 24,
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        {/* Log Level Dropdown */}
        <View
          style={{
            width: 120,
            height: 32,
            borderRadius: 6,
            borderWidth: 1,
            borderColor: "rgb(209, 213, 219)",
            backgroundColor: "white",
            paddingHorizontal: 12,
            justifyContent: "center",
          }}
        >
          <Text style={{ fontSize: 14, color: "rgb(55, 65, 81)" }}>
            {logLevel().charAt(0).toUpperCase() + logLevel().slice(1)}
          </Text>
        </View>

        {/* Search Box */}
        <View
          style={{
            flex: 1,
            height: 32,
            borderRadius: 6,
            borderWidth: 1,
            borderColor: "rgb(209, 213, 219)",
            backgroundColor: "white",
            paddingHorizontal: 12,
            justifyContent: "center",
          }}
        >
          <Text
            style={{
              fontSize: 14,
              color: searchText() ? "rgb(17, 24, 39)" : "rgb(156, 163, 175)",
            }}
          >
            {searchText() || "Search logs..."}
          </Text>
        </View>
      </View>

      {/* Log List */}
      <View style={{ flex: 1, padding: 16 }}>
        {filteredLogs.length === 0 ? (
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 14, color: "rgb(156, 163, 175)" }}>
              No logs to display
            </Text>
          </View>
        ) : (
          <View>
            {filteredLogs.map((log, index) => (
              <View
                style={{
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  borderBottomWidth: 1,
                  borderBottomColor: "rgb(243, 244, 246)",
                  flexDirection: "row",
                  gap: 12,
                }}
              >
                {/* Timestamp */}
                <Text
                  style={{
                    width: 100,
                    fontSize: 14,
                    fontFamily: '"SF Mono", monospace',
                    color: "rgb(107, 114, 128)",
                  }}
                >
                  {log.time || ""}
                </Text>

                {/* Log Level */}
                <View
                  style={{
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    borderRadius: 4,
                    backgroundColor: getLevelColor(log.type),
                    alignSelf: "flex-start",
                    minWidth: 60,
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: "600",
                      color: "white",
                      textTransform: "uppercase",
                    }}
                  >
                    {log.type}
                  </Text>
                </View>

                {/* Payload */}
                <Text
                  style={{
                    flex: 1,
                    fontSize: 14,
                    fontFamily: '"SF Mono", monospace',
                    color: "rgb(17, 24, 39)",
                  }}
                >
                  {log.payload}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}
