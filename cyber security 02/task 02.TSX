import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertMonitor } from "./siem/AlertMonitor";
import { LogAnalysis } from "./siem/LogAnalysis";
import { IncidentResponse } from "./siem/IncidentResponse";
import { SOCMetrics } from "./siem/SOCMetrics";
import { Shield, Activity, FileText, BarChart3 } from "lucide-react";

const SiemDashboard = () => {
  const [activeTab, setActiveTab] = useState("alerts");

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto p-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-primary to-accent p-3 rounded-xl">
              <Shield className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                SecureSOC SIEM
              </h1>
              <p className="text-muted-foreground text-sm">
                Security Information & Event Management Platform
              </p>
            </div>
          </div>
        </header>

        {/* Main Dashboard Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-muted/50">
            <TabsTrigger value="alerts" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Alert Monitor
            </TabsTrigger>
            <TabsTrigger value="logs" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Log Analysis
            </TabsTrigger>
            <TabsTrigger value="incidents" className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Incident Response
            </TabsTrigger>
            <TabsTrigger value="metrics" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              SOC Metrics
            </TabsTrigger>
          </TabsList>

          <div className="mt-6">
            <TabsContent value="alerts">
              <AlertMonitor />
            </TabsContent>
            <TabsContent value="logs">
              <LogAnalysis />
            </TabsContent>
            <TabsContent value="incidents">
              <IncidentResponse />
            </TabsContent>
            <TabsContent value="metrics">
              <SOCMetrics />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default SiemDashboard;