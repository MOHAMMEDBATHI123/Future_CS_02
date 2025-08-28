import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Shield, FileText, User, Clock, Download, Plus, AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface Incident {
  id: string;
  title: string;
  severity: "critical" | "high" | "medium" | "low";
  category: string;
  status: "open" | "investigating" | "contained" | "resolved";
  created: string;
  assignee: string;
  description: string;
  timeline: TimelineEvent[];
}

interface TimelineEvent {
  timestamp: string;
  event: string;
  user: string;
  details: string;
}

const mockIncidents: Incident[] = [
  {
    id: "INC-2024-001",
    title: "Malware Detection on Executive Workstation",
    severity: "critical",
    category: "Malware",
    status: "investigating",
    created: "2024-08-28 14:32:15",
    assignee: "Sarah Chen",
    description: "Advanced persistent threat detected on CEO's workstation. Suspicious network traffic and file modifications observed.",
    timeline: [
      {
        timestamp: "2024-08-28 14:32:15",
        event: "Incident Created",
        user: "System",
        details: "Automated alert from endpoint protection system"
      },
      {
        timestamp: "2024-08-28 14:35:22",
        event: "Investigation Started",
        user: "Sarah Chen",
        details: "Began forensic analysis of affected workstation"
      },
      {
        timestamp: "2024-08-28 14:42:18",
        event: "Network Isolation",
        user: "Mike Johnson",
        details: "Isolated affected workstation from corporate network"
      }
    ]
  },
  {
    id: "INC-2024-002", 
    title: "Suspicious Authentication Activity",
    severity: "high",
    category: "Authentication",
    status: "contained",
    created: "2024-08-28 13:45:30",
    assignee: "John Doe",
    description: "Multiple failed login attempts followed by successful authentication from unusual geographic location.",
    timeline: [
      {
        timestamp: "2024-08-28 13:45:30",
        event: "Incident Created",
        user: "System", 
        details: "Triggered by authentication monitoring rules"
      },
      {
        timestamp: "2024-08-28 13:52:14",
        event: "Account Disabled",
        user: "John Doe",
        details: "Temporarily disabled affected user account"
      }
    ]
  }
];

export const IncidentResponse = () => {
  const [incidents] = useState<Incident[]>(mockIncidents);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(incidents[0]);
  const [newIncidentForm, setNewIncidentForm] = useState({
    title: "",
    severity: "medium",
    category: "Security Breach",
    description: ""
  });
  const [showNewIncident, setShowNewIncident] = useState(false);
  const [newTimelineEvent, setNewTimelineEvent] = useState("");

  const getSeverityColor = (severity: string) => {
    switch(severity) {
      case "critical": return "bg-critical text-white";
      case "high": return "bg-high text-white";
      case "medium": return "bg-medium text-white";
      case "low": return "bg-low text-white";
      default: return "bg-muted";
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "open": return "bg-destructive text-white";
      case "investigating": return "bg-medium text-white";
      case "contained": return "bg-low text-white";
      case "resolved": return "bg-safe text-white";
      default: return "bg-muted";
    }
  };

  const incidentStats = {
    total: incidents.length,
    open: incidents.filter(i => i.status === "open").length,
    investigating: incidents.filter(i => i.status === "investigating").length,
    contained: incidents.filter(i => i.status === "contained").length,
    resolved: incidents.filter(i => i.status === "resolved").length
  };

  const generateReport = (incident: Incident) => {
    const report = `
INCIDENT RESPONSE REPORT
========================

INCIDENT INFORMATION:
- Incident ID: ${incident.id}
- Title: ${incident.title}
- Severity: ${incident.severity.toUpperCase()}
- Category: ${incident.category}
- Status: ${incident.status.toUpperCase()}
- Created: ${incident.created}
- Assigned to: ${incident.assignee}

DESCRIPTION:
${incident.description}

TIMELINE OF EVENTS:
${incident.timeline.map(event => 
  ${event.timestamp} - ${event.event} (${event.user}): ${event.details}
).join('\n')}

RECOMMENDATIONS:
- Implement additional monitoring for similar threats
- Review and update security policies
- Conduct security awareness training
- Consider infrastructure improvements

LESSONS LEARNED:
- Document key findings and improvements
- Update incident response procedures
- Share intelligence with security team

Report generated on: ${new Date().toLocaleString()}
    `;

    // Create and download the report
    const blob = new Blob([report], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = incident_report_${incident.id}.txt;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  return (
    <div className="space-y-6">
      {/* Incident Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-card to-muted">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">{incidentStats.total}</div>
            <div className="text-sm text-muted-foreground">Total</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-card to-muted">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-destructive">{incidentStats.open}</div>
            <div className="text-sm text-muted-foreground">Open</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-card to-muted">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-medium">{incidentStats.investigating}</div>
            <div className="text-sm text-muted-foreground">Investigating</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-card to-muted">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-low">{incidentStats.contained}</div>
            <div className="text-sm text-muted-foreground">Contained</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-card to-muted">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-safe">{incidentStats.resolved}</div>
            <div className="text-sm text-muted-foreground">Resolved</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Incident List */}
        <Card className="bg-gradient-to-br from-card to-muted">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2 text-primary">
                <Shield className="w-5 h-5" />
                Active Incidents
              </CardTitle>
              <Button 
                size="sm"
                onClick={() => setShowNewIncident(!showNewIncident)}
                className="bg-gradient-to-r from-primary to-accent"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Incident
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {showNewIncident && (
              <Card className="mb-4 bg-muted/50">
                <CardHeader>
                  <CardTitle className="text-sm">Create New Incident</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Incident title"
                    value={newIncidentForm.title}
                    onChange={(e) => setNewIncidentForm({...newIncidentForm, title: e.target.value})}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <Select value={newIncidentForm.severity} onValueChange={(value) => setNewIncidentForm({...newIncidentForm, severity: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={newIncidentForm.category} onValueChange={(value) => setNewIncidentForm({...newIncidentForm, category: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Security Breach">Security Breach</SelectItem>
                        <SelectItem value="Malware">Malware</SelectItem>
                        <SelectItem value="Authentication">Authentication</SelectItem>
                        <SelectItem value="Data Loss">Data Loss</SelectItem>
                        <SelectItem value="Network">Network</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Textarea
                    placeholder="Incident description"
                    value={newIncidentForm.description}
                    onChange={(e) => setNewIncidentForm({...newIncidentForm, description: e.target.value})}
                  />
                  <div className="flex gap-2">
                    <Button size="sm">Create Incident</Button>
                    <Button size="sm" variant="outline" onClick={() => setShowNewIncident(false)}>Cancel</Button>
                  </div>
                </CardContent>
              </Card>
            )}
            
            <div className="space-y-3">
              {incidents.map((incident) => (
                <div 
                  key={incident.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedIncident?.id === incident.id ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/30'
                  }`}
                  onClick={() => setSelectedIncident(incident)}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{incident.title}</div>
                      <div className="text-xs text-muted-foreground mt-1">{incident.id}</div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <Badge className={getSeverityColor(incident.severity)}>
                        {incident.severity.toUpperCase()}
                      </Badge>
                      <Badge className={getStatusColor(incident.status)}>
                        {incident.status.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-2 text-xs text-muted-foreground">
                    <span>{incident.assignee}</span>
                    <span>{incident.created}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Incident Details */}
        <Card className="bg-gradient-to-br from-card to-muted">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2 text-primary">
                <FileText className="w-5 h-5" />
                Incident Details
              </CardTitle>
              {selectedIncident && (
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => generateReport(selectedIncident)}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {selectedIncident ? (
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge className={getSeverityColor(selectedIncident.severity)}>
                      {selectedIncident.severity.toUpperCase()}
                    </Badge>
                    <Badge className={getStatusColor(selectedIncident.status)}>
                      {selectedIncident.status.toUpperCase()}
                    </Badge>
                    <Badge variant="outline">{selectedIncident.category}</Badge>
                  </div>
                  <h3 className="text-lg font-semibold">{selectedIncident.title}</h3>
                  <p className="text-sm text-muted-foreground">{selectedIncident.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span>Assigned: {selectedIncident.assignee}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>Created: {selectedIncident.created}</span>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="space-y-3">
                  <h4 className="font-medium">Timeline</h4>
                  <div className="space-y-3">
                    {selectedIncident.timeline.map((event, index) => (
                      <div key={index} className="flex gap-3 pb-3 border-b border-border last:border-0">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div className="font-medium text-sm">{event.event}</div>
                            <div className="text-xs text-muted-foreground">{event.timestamp}</div>
                          </div>
                          <div className="text-xs text-muted-foreground">by {event.user}</div>
                          <div className="text-sm mt-1">{event.details}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add Timeline Event */}
                <div className="space-y-3">
                  <h4 className="font-medium">Add Timeline Event</h4>
                  <Textarea
                    placeholder="Describe the action taken or event that occurred..."
                    value={newTimelineEvent}
                    onChange={(e) => setNewTimelineEvent(e.target.value)}
                    className="bg-input border-border"
                  />
                  <Button size="sm">Add Event</Button>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-4 border-t">
                  <Button size="sm" variant="outline">Update Status</Button>
                  <Button size="sm" variant="outline">Assign</Button>
                  <Button size="sm" variant="outline">Escalate</Button>
                  <Button size="sm" variant="destructive">Close Incident</Button>
                </div>
              </div>
            ) : (
              <div className="text-center text-muted-foreground">
                Select an incident to view details
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Alert className="border-primary/50">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Incident Response Guidelines</AlertTitle>
        <AlertDescription>
          Follow the standard incident response process: Identify → Contain → Investigate → Eradicate → Recover → Learn. 
          Always document actions in the timeline and generate reports for post-incident analysis.
        </AlertDescription>
      </Alert>
    </div>
  );
};