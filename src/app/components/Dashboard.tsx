import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceArea,
} from "recharts";
import { motion } from "motion/react";
import {
  FileText,
  Shield,
  AlertTriangle,
  Copy,
  CheckCircle2,
  Activity,
  TrendingUp,
  TrendingDown,
  Users,
  Building2,
  Clock,
  Calendar,
  ArrowUpRight,
  FileCheck,
  XCircle,
  AlertCircle,
  BarChart3,
  Zap,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";

interface DashboardProps {
  totalDocuments: number;
  analyzed: number;
  highRisk: number;
  duplicates: number;
  verified: number;
  avgReviewScore: number;
  totalTenants: number;
  totalUsers: number;
}

export function Dashboard({
  totalDocuments,
  analyzed,
  highRisk,
  duplicates,
  verified,
  avgReviewScore,
  totalTenants,
  totalUsers,
}: DashboardProps) {
  // Calculate more accurate metrics
  const processingRate = Math.round(
    (analyzed / totalDocuments) * 100,
  );
  const riskPercentage = Math.round(
    (highRisk / analyzed) * 100,
  );
  const duplicatePercentage = Math.round(
    (duplicates / analyzed) * 100,
  );
  const verificationRate = Math.round(
    (verified / analyzed) * 100,
  );
  const pendingReview = analyzed - verified - highRisk;
  const failedDocuments = totalDocuments - analyzed;
  const tamperedDocuments = Math.floor(highRisk * 0.4); // Subset of high risk that are tampered
  const tamperedPercentage = Math.round(
    (tamperedDocuments / analyzed) * 100,
  );

  // Critical metrics to highlight
  const criticalStats = [
    {
      label: "Total Documents",
      value: totalDocuments,
      total: totalDocuments,
      percentage: 100,
      icon: <FileText className="w-5 h-5" />,
      color: "blue",
      critical: true,
      trend: 15.3,
      trendLabel: "vs last week",
      trendIsPositive: true,
    },
    {
      label: "Duplicates Detected",
      value: duplicates,
      total: analyzed,
      percentage: duplicatePercentage,
      icon: <Copy className="w-5 h-5" />,
      color: "amber",
      critical: true,
      trend: -12.5, // negative is good for duplicates
      trendLabel: "vs last week",
      trendIsPositive: false, // lower is better for duplicates
    },
    {
      label: "Tampered Documents",
      value: tamperedDocuments,
      total: analyzed,
      percentage: tamperedPercentage,
      icon: <XCircle className="w-5 h-5" />,
      color: "red",
      critical: true,
      trend: -15.8, // negative is good for tampered
      trendLabel: "vs last week",
      trendIsPositive: false, // lower is better for tampered documents
    },
  ];

  // Primary stats cards
  const primaryStats = [
    {
      label: "Total Documents",
      value: totalDocuments.toLocaleString(),
      sublabel: `${failedDocuments} processing failed`,
      icon: <FileText className="w-6 h-6" />,
      color: "bg-blue-50",
      iconColor: "text-blue-600",
      borderColor: "border-blue-200",
    },
    {
      label: "Documents Analyzed",
      value: analyzed.toLocaleString(),
      sublabel: `${processingRate}% processing rate`,
      icon: <Activity className="w-6 h-6" />,
      color: "bg-emerald-50",
      iconColor: "text-emerald-600",
      borderColor: "border-emerald-200",
    },
    {
      label: "Verified Clean",
      value: verified.toLocaleString(),
      sublabel: `${verificationRate}% verification rate`,
      icon: <CheckCircle2 className="w-6 h-6" />,
      color: "bg-green-50",
      iconColor: "text-green-600",
      borderColor: "border-green-200",
    },
    {
      label: "Integrity Score",
      value: `${avgReviewScore.toFixed(1)}%`,
      sublabel: "Average document score",
      icon: <Shield className="w-6 h-6" />,
      color: "bg-violet-50",
      iconColor: "text-violet-600",
      borderColor: "border-violet-200",
    },
  ];

  const recentActivity = [
    {
      id: 1,
      icon: <FileCheck className="w-5 h-5 text-green-600" />,
      title: "Document Verified",
      description: "Annual_Report_2024.pdf has been verified",
      time: "5 minutes ago",
      color: "bg-green-50",
    },
    {
      id: 2,
      icon: <AlertTriangle className="w-5 h-5 text-rose-600" />,
      title: "High Risk Detected",
      description:
        "Contract_Amendment.docx flagged as high risk",
      time: "12 minutes ago",
      color: "bg-rose-50",
    },
    {
      id: 3,
      icon: <Copy className="w-5 h-5 text-amber-600" />,
      title: "Duplicate Found",
      description: "Invoice_INV-2024-001.pdf is a duplicate",
      time: "23 minutes ago",
      color: "bg-amber-50",
    },
    {
      id: 4,
      icon: <Users className="w-5 h-5 text-blue-600" />,
      title: "New User Added",
      description: "Sarah Johnson joined as Security Analyst",
      time: "1 hour ago",
      color: "bg-blue-50",
    },
    {
      id: 5,
      icon: <FileText className="w-5 h-5 text-violet-600" />,
      title: "Batch Processing Complete",
      description: "45 documents processed successfully",
      time: "2 hours ago",
      color: "bg-violet-50",
    },
  ];

  const quickActions = [
    {
      title: "Upload Documents",
      description: "Add new documents for analysis",
      icon: <FileText className="w-6 h-6" />,
      color: "bg-[#3da9e6]",
      action: "documents",
    },
    {
      title: "Manage Tenants",
      description: "View and configure tenants",
      icon: <Building2 className="w-6 h-6" />,
      color: "bg-indigo-500",
      action: "tenant-management",
    },
    {
      title: "Manage Users",
      description: "Add or edit user accounts",
      icon: <Users className="w-6 h-6" />,
      color: "bg-pink-500",
      action: "user-management",
    },
    {
      title: "View Audit Logs",
      description: "Monitor system activity",
      icon: <Shield className="w-6 h-6" />,
      color: "bg-cyan-500",
      action: "audit-monitoring",
    },
  ];

  // Review Score Distribution Data - 8 data points for parallel waves (2 per quarter)
  const yearlyChartData = [
    { id: "q1-p1", quarter: "Q1-1", wave1: 0, wave2: 0 },
    { id: "q1-p2", quarter: "Q1-2", wave1: 22, wave2: 3 },
    { id: "q2-p1", quarter: "Q2-1", wave1: 28, wave2: 9 },
    { id: "q2-p2", quarter: "Q2-2", wave1: 38, wave2: 15 },
    { id: "q3-p1", quarter: "Q3-1", wave1: 42, wave2: 19 },
    { id: "q3-p2", quarter: "Q3-2", wave1: 38, wave2: 17 },
    { id: "q4-p1", quarter: "Q4-1", wave1: 32, wave2: 11 },
    { id: "q4-p2", quarter: "Q4-2", wave1: 35, wave2: 13 },
  ];

  // Quarterly summary metrics
  const quarterlySummary = [
    {
      id: "q1-summary",
      quarter: "Q1",
      label: "Jan - Mar",
      totalDocuments: 11,
      avgReviewScore: 2,
      scoreRange: "1 - 3",
      color: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      id: "q2-summary",
      quarter: "Q2",
      label: "Apr - Jun",
      totalDocuments: 33,
      avgReviewScore: 12,
      scoreRange: "9 - 15",
      color: "bg-cyan-50",
      borderColor: "border-cyan-200",
    },
    {
      id: "q3-summary",
      quarter: "Q3",
      label: "Jul - Sep",
      totalDocuments: 40,
      avgReviewScore: 18,
      scoreRange: "17 - 19",
      color: "bg-indigo-50",
      borderColor: "border-indigo-200",
    },
    {
      id: "q4-summary",
      quarter: "Q4",
      label: "Oct - Dec",
      totalDocuments: 34,
      avgReviewScore: 12,
      scoreRange: "11 - 13",
      color: "bg-violet-50",
      borderColor: "border-violet-200",
    },
  ];

  // Document Type Distribution
  const documentTypeDistribution = [
    { id: "dt-1", name: "Invoices", value: 340, color: "#0c4a6e" },
    { id: "dt-2", name: "Receipts", value: 280, color: "#3b82f6" },
    { id: "dt-3", name: "Healthcare Claims", value: 195, color: "#10b981" },
    { id: "dt-4", name: "Warranty Claims", value: 145, color: "#f59e0b" },
  ];

  // Top Tampered Documents
  const topTamperedDocuments = [
    {
      id: 1,
      name: "Financial_Report_Q4_2024.pdf",
      tamperScore: 94,
      riskLevel: "Critical",
      detectedDate: "2024-03-08",
      uploadedBy: "John Smith",
      tenant: "Acme Corp",
    },
    {
      id: 2,
      name: "Contract_Amendment_v3.docx",
      tamperScore: 89,
      riskLevel: "Critical",
      detectedDate: "2024-03-07",
      uploadedBy: "Sarah Johnson",
      tenant: "TechStart Inc",
    },
    {
      id: 3,
      name: "Invoice_INV-2024-1847.pdf",
      tamperScore: 86,
      riskLevel: "High",
      detectedDate: "2024-03-07",
      uploadedBy: "Mike Chen",
      tenant: "Global Services",
    },
    {
      id: 4,
      name: "Employee_Records_2024.xlsx",
      tamperScore: 83,
      riskLevel: "Critical",
      detectedDate: "2024-03-06",
      uploadedBy: "Emily Davis",
      tenant: "Acme Corp",
    },
    {
      id: 5,
      name: "Legal_Document_Draft.pdf",
      tamperScore: 81,
      riskLevel: "High",
      detectedDate: "2024-03-06",
      uploadedBy: "Robert Brown",
      tenant: "Legal Partners LLC",
    },
    {
      id: 6,
      name: "Budget_Proposal_2024.xlsx",
      tamperScore: 78,
      riskLevel: "High",
      detectedDate: "2024-03-05",
      uploadedBy: "Lisa Anderson",
      tenant: "TechStart Inc",
    },
    {
      id: 7,
      name: "Partnership_Agreement.docx",
      tamperScore: 76,
      riskLevel: "High",
      detectedDate: "2024-03-05",
      uploadedBy: "David Wilson",
      tenant: "Global Services",
    },
    {
      id: 8,
      name: "Tax_Returns_2023.pdf",
      tamperScore: 74,
      riskLevel: "High",
      detectedDate: "2024-03-04",
      uploadedBy: "Jennifer Taylor",
      tenant: "Acme Corp",
    },
    {
      id: 9,
      name: "Compliance_Report_March.pdf",
      tamperScore: 72,
      riskLevel: "High",
      detectedDate: "2024-03-04",
      uploadedBy: "Chris Martinez",
      tenant: "Legal Partners LLC",
    },
    {
      id: 10,
      name: "Audit_Summary_2024.xlsx",
      tamperScore: 70,
      riskLevel: "High",
      detectedDate: "2024-03-03",
      uploadedBy: "Amanda White",
      tenant: "TechStart Inc",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-gray-900 text-[26px]">
              Dashboard
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Real-time document integrity monitoring and
              analytics
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>

      <div className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Critical Alerts Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {criticalStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl p-5 border border-gray-200 relative"
            >
              <div className="absolute top-5 right-5">
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    stat.color === "rose"
                      ? "bg-rose-50 text-rose-600"
                      : stat.color === "amber"
                        ? "bg-amber-50 text-amber-600"
                        : stat.color === "red"
                          ? "bg-red-50 text-red-600"
                          : "bg-blue-50 text-blue-600"
                  }`}
                >
                  <div className="w-6 h-6">{stat.icon}</div>
                </div>
              </div>
              <div className="pr-16">
                <div className="text-sm text-gray-500 mb-2">
                  {stat.label}
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-3">
                  {stat.value}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* System Health and Processing Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-[30%_70%] gap-6">
          {/* Document Types */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold text-gray-900">
                Document Types
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={documentTypeDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {documentTypeDistribution.map((entry) => (
                      <Cell key={entry.id} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-4">
                {documentTypeDistribution.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-gray-600">{item.name}</span>
                    </div>
                    <span className="font-medium text-gray-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Review Score Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Yearly Overview - 2024
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Document count and review score trends across quarters
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#3b82f6]" />
                  <span className="text-xs text-gray-600">Document Count</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#06b6d4]" />
                  <span className="text-xs text-gray-600">Review Score</span>
                </div>
              </div>
            </div>

            <div className="mt-4 relative">
              <ResponsiveContainer width="100%" height={350}>
                <ComposedChart
                  data={yearlyChartData}
                  margin={{
                    top: 20,
                    right: 60,
                    left: 10,
                    bottom: 20,
                  }}
                >
                  <defs>
                    {/* Waterfall gradient for Wave 1 - Blue */}
                    <linearGradient
                      id="wave1Gradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop key="wave1-stop-1" offset="0%" stopColor="#3b82f6" stopOpacity={0.2} />
                      <stop key="wave1-stop-2" offset="50%" stopColor="#60a5fa" stopOpacity={0.1} />
                      <stop key="wave1-stop-3" offset="100%" stopColor="#93c5fd" stopOpacity={0.02} />
                    </linearGradient>

                    {/* Waterfall gradient for Wave 2 - Cyan */}
                    <linearGradient
                      id="wave2Gradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop key="wave2-stop-1" offset="0%" stopColor="#06b6d4" stopOpacity={0.25} />
                      <stop key="wave2-stop-2" offset="50%" stopColor="#22d3ee" stopOpacity={0.12} />
                      <stop key="wave2-stop-3" offset="100%" stopColor="#67e8f9" stopOpacity={0.03} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    key="chart-grid"
                    strokeDasharray="3 3"
                    stroke="#e5e7eb"
                    vertical={false}
                  />

                  <XAxis
                    key="chart-xaxis"
                    dataKey="quarter"
                    tick={{ fontSize: 11, fill: "#6b7280" }}
                    tickLine={false}
                    axisLine={{
                      stroke: "#d1d5db",
                    }}
                    tickFormatter={(value) => {
                      // Show only main quarters (Q1, Q2, Q3, Q4)
                      if (value === "Q1-2") return "Q1";
                      if (value === "Q2-2") return "Q2";
                      if (value === "Q3-2") return "Q3";
                      if (value === "Q4-2") return "Q4";
                      return "";
                    }}
                  />

                  <YAxis
                    key="chart-yaxis"
                    tick={{ fontSize: 11, fill: "#6b7280" }}
                    tickLine={false}
                    axisLine={{
                      stroke: "#d1d5db",
                    }}
                    domain={[0, 50]}
                    ticks={[0, 10, 20, 30, 40, 50]}
                  />

                  <Tooltip
                    key="chart-tooltip"
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white p-4 rounded-lg border border-gray-300 shadow-xl"
                          >
                            <div className="space-y-2">
                              <div className="flex items-center justify-between gap-6">
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 rounded-full bg-[#3b82f6]" />
                                  <span className="text-xs text-gray-600">
                                    Wave 1:
                                  </span>
                                </div>
                                <span className="text-xs font-semibold text-gray-900">
                                  {data.wave1}
                                </span>
                              </div>
                              <div className="flex items-center justify-between gap-6">
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 rounded-full bg-[#06b6d4]" />
                                  <span className="text-xs text-gray-600">
                                    Wave 2:
                                  </span>
                                </div>
                                <span className="text-xs font-semibold text-gray-900">
                                  {data.wave2}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        );
                      }
                      return null;
                    }}
                  />

                  <Area
                    key="wave1-area"
                    type="monotone"
                    dataKey="wave1"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                    fill="url(#wave1Gradient)"
                    animationDuration={1500}
                    animationBegin={0}
                  />

                  <Area
                    key="wave2-area"
                    type="monotone"
                    dataKey="wave2"
                    stroke="#06b6d4"
                    strokeWidth={2.5}
                    fill="url(#wave2Gradient)"
                    animationDuration={1500}
                    animationBegin={200}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            {/* Quarterly Summary Cards */}
            <div className="grid grid-cols-4 gap-3 mt-6">
              {quarterlySummary.map((summary, index) => (
                <motion.div
                  key={summary.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.3 }}
                  className={`${summary.color} border ${summary.borderColor} rounded-lg p-4`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-gray-700 mb-3">
                    <span>{summary.quarter}</span>
                    <span className="text-[10px] text-gray-500 font-normal">{summary.label}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-gray-600">Docs:</span>
                      <span className="text-xs font-bold text-gray-900">
                        {summary.totalDocuments.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-gray-600">Avg Score:</span>
                      <span className="text-xs font-bold text-gray-900">
                        {summary.avgReviewScore}
                      </span>
                    </div>
                    <div className="pt-1 border-t border-gray-200">
                      <div className="text-[10px] text-gray-500">
                        Range: {summary.scoreRange}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Top Tampered Documents */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <h2 className="text-lg font-semibold text-gray-900">
                Top 10 Tampered Documents
              </h2>
            </div>
            <button className="text-sm text-[#3da9e6] hover:text-[#2d95cf] font-medium flex items-center gap-1">
              View All
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Document Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Tamper Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Risk Level
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Detected
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Uploaded By
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Tenant
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {topTamperedDocuments.map((doc) => (
                  <motion.tr
                    key={doc.id}
                    whileHover={{ backgroundColor: "#f9fafb" }}
                    className="cursor-pointer transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-medium text-gray-900">
                          {doc.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`text-sm font-bold ${
                          doc.tamperScore >= 80
                            ? "text-red-600"
                            : doc.tamperScore >= 70
                              ? "text-rose-600"
                              : "text-orange-600"
                        }`}
                      >
                        {doc.tamperScore}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          doc.riskLevel === "Critical"
                            ? "bg-red-100 text-red-700"
                            : "bg-rose-100 text-rose-700"
                        }`}
                      >
                        {doc.riskLevel}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {new Date(
                        doc.detectedDate,
                      ).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {doc.uploadedBy}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {doc.tenant}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  Recent Activity
                </h2>
                <button className="text-sm text-[#3da9e6] hover:text-[#2d95cf] font-medium flex items-center gap-1">
                  View All
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              <div className="divide-y divide-gray-200">
                {recentActivity.map((activity) => (
                  <motion.div
                    key={activity.id}
                    whileHover={{ backgroundColor: "#f9fafb" }}
                    className="px-6 py-4 flex items-start gap-4 cursor-pointer transition-colors"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg ${activity.color} flex items-center justify-center flex-shrink-0`}
                    >
                      {activity.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-gray-900">
                        {activity.title}
                      </h3>
                      <p className="text-sm text-gray-600 truncate">
                        {activity.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 whitespace-nowrap">
                      <Clock className="w-3 h-3" />
                      {activity.time}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Quick Actions
                </h2>
              </div>
              <div className="p-4 space-y-3">
                {quickActions.map((action, index) => (
                  <motion.button
                    key={action.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full text-left p-4 rounded-xl border border-gray-200 hover:border-[#3da9e6] hover:shadow-md transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-xl ${action.color} text-white flex items-center justify-center group-hover:scale-110 transition-transform`}
                      >
                        {action.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#3da9e6] transition-colors">
                          {action.title}
                        </h3>
                        <p className="text-xs text-gray-600 truncate">
                          {action.description}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#3da9e6] transition-colors" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}