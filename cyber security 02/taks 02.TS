import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { FileText, Search, Database, Filter, Download, Calendar } from "lucide-react";

interface LogEntry {
  id: string;
  timestamp: string;
  source: string;
  level: "INFO" | "WARN" | "ERROR" | "DEBUG";
  message: string;
  user?: string;
  ip?: string;
  details?: string;
}

const mockLogs: LogEntry[] = [
  {
    id: "LOG-001",
    timestamp: "2024-08-28 14:35:22",
    source: "web-server",
    level: "ERROR",
    message: "Failed authentication attempt",
    user: "admin",
    ip: "203.0.113.45",
    details: "Multiple failed login attempts detected from suspicious IP address"
  },
  {
    id: "LOG-002", 
    timestamp: "2024-08-28 14:33:18",
    source: "firewall",
    level: "WARN",
    message: "Blocked suspicious traffic",
    ip: "198.51.100.23",
    details: "Port scan detected from external IP, blocked by security rules"
  },
  {
    id: "LOG-003",
    timestamp: "2024-08-28 14:30:45",
    source: "database",
    level: "INFO",
    message: "Query execution completed",
    user: "app_user",
    details: "SELECT query on user_accounts table executed successfully"
  },
  {
    id: "LOG-004",
    timestamp: "2024-08-28 14:28:12",
    source: "antivirus",
    level: "ERROR",
    message: "Malware signature detected",
    details: "Trojan.Generic.KD.123456 found in C:\\Users\\jdoe\\Downloads\\suspicious.exe"
  },
  {
    id: "LOG-005",
    timestamp: "2024-08-28 14:25:30",
    source: "proxy",
    level: "WARN", 
    message: "Access to blocked website",
    user: "jane.smith",
    ip: "192.168.1.75",
    details: "Attempted access to malicious domain blocked by web filter"
  }
];

export const LogAnalysis = () => {
  const [logs] = useState<LogEntry[]>(mockLogs);
  const [searchQuery, setSearchQuery] = useState("");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [levelFilter, setLevelFilter] = useState("all");
  const [selectedTimeRange, setSelectedTimeRange] = useState("1h");
  const [customQuery, setCustomQuery] = useState("");

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.details?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.user?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.ip?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSource = sourceFilter === "all" || log.source === sourceFilter;
    const matchesLevel = levelFilter === "all" || log.level === levelFilter;
    
    return matchesSearch && matchesSource && matchesLevel;
  });

  const getLevelColor = (level: string) => {
    switch(level) {
      case "ERROR": return "bg-critical text-white";
      case "WARN": return "bg-medium text-white";
      case "INFO": return "bg-primary text-white";
      case "DEBUG": return "bg-muted text-foreground";
      default: return "bg-muted";
    }
  };

  const logStats = {
    total: logs.length,
    errors: logs.filter(l => l.level === "ERROR").length,
    warnings: logs.filter(l => l.level === "WARN").length,
    info: logs.filter(l => l.level === "INFO").length,
    debug: logs.filter(l => l.level === "DEBUG").length
  };

  const uniqueSources = [...new Set(logs.map(log => log.source))];

  return (
    <div className="space-y-6">
      {/* Log Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-card to-muted">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">{logStats.total}</div>
            <div className="text-sm text-muted-foreground">Total Logs</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-card to-muted">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-critical">{logStats.errors}</div>
            <div className="text-sm text-muted-foreground">Errors</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-card to-muted">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-medium">{logStats.warnings}</div>
            <div className="text-sm text-muted-foreground">Warnings</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-card to-muted">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{logStats.info}</div>
            <div className="text-sm text-muted-foreground">Info</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-card to-muted">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-muted-foreground">{logStats.debug}</div>
            <div className="text-sm text-muted-foreground">Debug</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-gradient-to-br from-card to-muted">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Search className="w-5 h-5" />
              Log Search & Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search Logs</label>
              <Input
                placeholder="Search by message, user, IP, or details..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-input border-border"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Source</label>
                <Select value={sourceFilter} onValueChange={setSourceFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sources</SelectItem>
                    {uniqueSources.map(source => (
                      <SelectItem key={source} value={source}>{source}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Level</label>
                <Select value={levelFilter} onValueChange={setLevelFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="ERROR">ERROR</SelectItem>
                    <SelectItem value="WARN">WARN</SelectItem>
                    <SelectItem value="INFO">INFO</SelectItem>
                    <SelectItem value="DEBUG">DEBUG</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Time Range</label>
              <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1h">Last Hour</SelectItem>
                  <SelectItem value="24h">Last 24 Hours</SelectItem>
                  <SelectItem value="7d">Last 7 Days</SelectItem>
                  <SelectItem value="30d">Last 30 Days</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                <Filter className="w-4 h-4 mr-2" />
                Apply Filters
              </Button>
              <Button variant="outline" className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Database className="w-5 h-5" />
              Advanced Query Builder
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Custom Query (ELK/Splunk Syntax)</label>
              <Textarea
                placeholder="source:web-server AND level:ERROR&#10;OR ip:192.168.1.* AND NOT user:system&#10;&#10;Example queries:&#10;- source:firewall AND message:blocked&#10;- level:(ERROR OR WARN) AND timestamp:[now-1h TO now]&#10;- user:admin AND ip:203.0.113.*"
                value={customQuery}
                onChange={(e) => setCustomQuery(e.target.value)}
                className="bg-input border-border font-mono text-sm min-h-32"
              />
            </div>
            <div className="flex gap-2">
              <Button className="flex-1 bg-gradient-to-r from-primary to-accent">
                <Search className="w-4 h-4 mr-2" />
                Execute Query
              </Button>
              <Button variant="outline">
                Save Query
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Log Entries */}
      <Card className="bg-gradient-to-br from-card to-muted">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <FileText className="w-5 h-5" />
            Log Entries ({filteredLogs.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {filteredLogs.map((log) => (
              <div key={log.id} className="border border-border rounded-lg p-4 bg-card/50 hover:bg-card/70 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {log.timestamp}
                      <Badge variant="outline" className="font-mono">{log.source}</Badge>
                      <Badge className={getLevelColor(log.level)}>{log.level}</Badge>
                    </div>
                    <div className="font-medium text-foreground">{log.message}</div>
                    {log.details && (
                      <div className="text-sm text-muted-foreground bg-muted/30 p-2 rounded">
                        {log.details}
                      </div>
                    )}
                    <div className="flex gap-4 text-xs text-muted-foreground">
                      {log.user && <span>User: {log.user}</span>}
                      {log.ip && <span>IP: {log.ip}</span>}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline">Details</Button>
                    <Button size="sm" variant="outline">Flag</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};