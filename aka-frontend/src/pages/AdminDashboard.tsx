import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { 
  Users, FileSpreadsheet, Hourglass, CheckSquare, 
  MapPin, Phone, Mail, Search, Check, Ban, Eye,
  Trash2, ShieldAlert, Award, FileText, ArrowLeft,
  ChevronRight, Laptop, ServerCrash, ExternalLink,
  Package, FolderOpen, RefreshCw
} from "lucide-react";
import api from "../services/api";

interface DashboardStats {
  totalProducts: number;
  totalProjects: number;
  totalQuotes: number;
  totalContactMessages: number;
  pendingQuotes: number;
  pendingContactMessages: number;
  totalCategories: number;
  totalRegisteredUsers: number;
  recentQuotes: any[];
  recentInquiries: any[];
  recentUsers: any[];
}

export default function AdminDashboard() {
  const { user, users, quotes, updateQuoteStatus, deleteQuoteRequest } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<"quotes" | "users" | "inquiries">("quotes");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQuote, setSelectedQuote] = useState<any | null>(null);
  
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);

  const [inquiries, setInquiries] = useState<any[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);

  const fetchStats = async () => {
    setStatsLoading(true);
    try {
      const response = await api.get("/api/dashboard/stats");
      if (response.data && response.data.success) {
        setStats(response.data.data);
      } else {
        setStatsError(response.data.message || "Failed to retrieve statistics.");
      }
    } catch (e: any) {
      setStatsError(e.response?.data?.message || "Failed to connect to administrative console backend.");
    } finally {
      setStatsLoading(false);
    }
  };

  const fetchInquiries = async () => {
    setInquiriesLoading(true);
    try {
      const response = await api.get("/api/contact?size=100");
      if (response.data && response.data.success) {
        setInquiries(response.data.data.content || []);
      }
    } catch (e) {
      console.error("Failed to load inquiries", e);
    } finally {
      setInquiriesLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role === "admin") {
      fetchStats();
      fetchInquiries();
    }
  }, [user]);

  const handleUpdateInquiryStatus = async (id: number, status: string) => {
    try {
      const response = await api.put(`/api/contact/${id}/status?status=${status}`);
      if (response.data && response.data.success) {
        fetchInquiries();
        fetchStats();
      }
    } catch (e) {
      console.error("Failed to update inquiry status", e);
    }
  };


  // Authenticate Admin access role
  if (!user || user.role !== "admin") {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center animate-fadeIn">
        <div className="bg-white border border-red-100 rounded-3xl p-8 sm:p-12 shadow-xl space-y-6 max-w-xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-50/20 rounded-full blur-2xl" />
          
          <div className="w-16 h-16 bg-red-50 border border-red-100 rounded-full flex items-center justify-center mx-auto text-red-500">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-display font-bold text-neutral-900">
              Administrative Clearance Required
            </h1>
            <p className="text-neutral-500 text-sm max-w-sm mx-auto leading-relaxed">
              Your active session credentials do not possess B2B systems clearance. This attempt is monitored by organizational telemetry.
            </p>
          </div>

          <div className="p-4 bg-brand-gold-100/50 border border-brand-gold-400/20 rounded-2xl text-left space-y-1.5 max-w-sm mx-auto">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-700">
              Simulate Administrative Access
            </h4>
            <p className="text-[11px] text-neutral-600 leading-relaxed">
              To evaluate this screen, logout and authenticate utilizing the Admin account: <strong>admin@aka-gifting.com</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              to="/login"
              className="px-5 py-2.5 bg-brand-navy-950 hover:bg-neutral-800 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-all"
            >
              Access Admin Session
            </Link>
            <Link
              to="/"
              className="px-5 py-2.5 bg-white border border-neutral-200 hover:bg-neutral-50 text-neutral-700 rounded-xl font-bold text-xs uppercase tracking-wider transition-all"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Filter quotes based on search query
  const filteredQuotes = quotes.filter((q) => {
    const term = searchQuery.toLowerCase().trim();
    if (!term) return true;
    return (
      q.companyName.toLowerCase().includes(term) ||
      q.contactPerson.toLowerCase().includes(term) ||
      q.productNeeded.toLowerCase().includes(term) ||
      q.id.toLowerCase().includes(term)
    );
  });

  // Filter users based on search query
  const filteredUsers = users.filter((u) => {
    const term = searchQuery.toLowerCase().trim();
    if (!term) return true;
    return (
      u.name.toLowerCase().includes(term) ||
      u.company.toLowerCase().includes(term) ||
      u.email.toLowerCase().includes(term)
    );
  });

  // Filter inquiries based on search query
  const filteredInquiries = inquiries.filter((inq) => {
    const term = searchQuery.toLowerCase().trim();
    if (!term) return true;
    return (
      inq.fullName.toLowerCase().includes(term) ||
      (inq.companyName && inq.companyName.toLowerCase().includes(term)) ||
      inq.email.toLowerCase().includes(term) ||
      inq.message.toLowerCase().includes(term)
    );
  });


  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10 animate-fadeIn">
      
      {/* 1. BRAND TELEMETRY BANNER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-200 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#C5A059] tracking-widest">
            <Laptop className="w-4 h-4 shrink-0" />
            <span>HQ Systems Control</span>
          </div>
          <h1 className="text-3xl font-display font-bold text-neutral-900 tracking-tight mt-1">
            Enterprise Command Console
          </h1>

          <p className="text-neutral-500 text-sm mt-0.5 font-sans">
            Review incoming B2B RFP proposals, manage organizational accounts, and coordinate customization estimates.
          </p>
        </div>
        <Link
          to="/profile"
          className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-900 font-mono font-bold transition-colors border border-neutral-200 px-3 py-1.5 rounded-xl bg-white shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Admin View</span>
        </Link>
      </div>

      {/* 2. STATS OVERVIEW Bento Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
        
        {/* Metric 1: Users */}
        <div className="bg-white border border-neutral-100 rounded-2xl p-5 shadow-sm space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-blue-50/35 rounded-full blur-xl" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">Registered Users</span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-0.5">
            <p className="text-2xl sm:text-3xl font-display font-bold text-neutral-900">{stats?.totalRegisteredUsers ?? 0}</p>
            <p className="text-[10px] text-neutral-500">B2B Registered Clients</p>
          </div>
        </div>

        {/* Metric 2: Quote Requests */}
        <div className="bg-white border border-neutral-100 rounded-2xl p-5 shadow-sm space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-[#C5A059]/5 rounded-full blur-xl" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">Quote Requests</span>
            <div className="p-2 bg-brand-gold-100 text-[#C5A059] rounded-xl border border-[#C5A059]/20">
              <FileSpreadsheet className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-0.5">
            <p className="text-2xl sm:text-3xl font-display font-bold text-neutral-900">{stats?.totalQuotes ?? 0}</p>
            <p className="text-[10px] text-neutral-500">RFQ Estimations</p>
          </div>
        </div>

        {/* Metric 3: Contact Enquiries */}
        <div className="bg-white border border-neutral-100 rounded-2xl p-5 shadow-sm space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-amber-50/40 rounded-full blur-xl" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">Contact Enquiries</span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl border border-amber-100">
              <Mail className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-0.5">
            <p className="text-2xl sm:text-3xl font-display font-bold text-neutral-900">{stats?.totalContactMessages ?? 0}</p>
            <p className="text-[10px] text-neutral-500">General business messages</p>
          </div>
        </div>

        {/* Metric 4: Total Products */}
        <div className="bg-white border border-neutral-100 rounded-2xl p-5 shadow-sm space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-50/45 rounded-full blur-xl" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">Total Products</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-0.5">
            <p className="text-2xl sm:text-3xl font-display font-bold text-neutral-900">{stats?.totalProducts ?? 0}</p>
            <p className="text-[10px] text-neutral-500">Merchandise items</p>
          </div>
        </div>

        {/* Metric 5: Total Categories */}
        <div className="bg-white border border-neutral-100 rounded-2xl p-5 shadow-sm space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-purple-50/40 rounded-full blur-xl" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">Total Categories</span>
            <div className="p-2 bg-purple-50 text-purple-600 rounded-xl border border-purple-100">
              <FolderOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-0.5">
            <p className="text-2xl sm:text-3xl font-display font-bold text-neutral-900">{stats?.totalCategories ?? 0}</p>
            <p className="text-[10px] text-neutral-500">Merchandise categories</p>
          </div>
        </div>

      </div>

      {/* 3. CORE MANAGEMENT PANEL */}
      <div className="bg-white border border-neutral-100 rounded-3xl p-6 sm:p-8 shadow-sm">
        
        {/* Tab switchers + Search */}
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 border-b border-neutral-100 pb-6 mb-6">
          <div className="flex bg-neutral-100 p-1 rounded-xl self-start">
            <button
              onClick={() => { setActiveTab("quotes"); setSearchQuery(""); }}
              className={`px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wide transition-all ${
                activeTab === "quotes"
                  ? "bg-white text-neutral-900 shadow-sm"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              Corporate RFQ Requests
            </button>
            <button
              onClick={() => { setActiveTab("users"); setSearchQuery(""); }}
              className={`px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wide transition-all ${
                activeTab === "users"
                  ? "bg-white text-neutral-900 shadow-sm"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              Enterprise Clients
            </button>
            <button
              onClick={() => { setActiveTab("inquiries"); setSearchQuery(""); }}
              className={`px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wide transition-all ${
                activeTab === "inquiries"
                  ? "bg-white text-neutral-900 shadow-sm"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              Contact Enquiries
            </button>
          </div>

          <div className="relative flex-grow md:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder={
                activeTab === "quotes" 
                  ? "Search RFQ or Company..." 
                  : activeTab === "users"
                  ? "Search Name or Email..."
                  : "Search Inquiries..."
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#C5A059] focus:outline-none rounded-xl text-xs transition-colors"
            />
          </div>
        </div>


        {/* TAB 1: QUOTES MANAGEMENT */}
        {activeTab === "quotes" && (
          <div className="space-y-6">
            {filteredQuotes.length === 0 ? (
              <div className="py-16 text-center text-neutral-400 font-sans text-xs">
                No corporate proposals matched your filters.
              </div>
            ) : (
              <div className="overflow-x-auto border border-neutral-100 rounded-2xl">
                <table className="w-full border-collapse text-left text-xs text-neutral-600 font-sans">
                  <thead className="bg-neutral-50 text-neutral-500 font-mono text-[10px] uppercase font-bold tracking-wider border-b border-neutral-100">
                    <tr>
                      <th className="p-4">Reference</th>
                      <th className="p-4">Enterprise Partner</th>
                      <th className="p-4">Required Merchandise</th>
                      <th className="p-4">Quantity</th>
                      <th className="p-4">Date</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Review Panel</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredQuotes.map((quote) => (
                      <tr key={quote.id} className="hover:bg-neutral-50/30 transition-colors">
                        <td className="p-4 font-mono font-bold text-neutral-900">{quote.id.toUpperCase()}</td>
                        <td className="p-4">
                          <div className="font-semibold text-neutral-900">{quote.companyName}</div>
                          <div className="text-[10px] text-neutral-400 flex flex-wrap items-center gap-1.5 mt-0.5">
                            <span>{quote.contactPerson}</span>
                            <span>•</span>
                            <span>{quote.phone}</span>
                          </div>
                        </td>
                        <td className="p-4 max-w-xs truncate font-medium text-neutral-800" title={quote.productNeeded}>
                          {quote.productNeeded}
                        </td>
                        <td className="p-4 font-bold text-neutral-900 font-mono">{quote.estimatedQuantity} items</td>
                        <td className="p-4 font-mono text-neutral-500">{quote.date}</td>
                        <td className="p-4">
                          {quote.status === "approved" && (
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase bg-emerald-50 text-emerald-700 border border-emerald-100">Approved</span>
                          )}
                          {quote.status === "reviewed" && (
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase bg-blue-50 text-blue-700 border border-blue-100">Reviewed</span>
                          )}
                          {quote.status === "rejected" && (
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase bg-red-50 text-red-700 border border-red-100">Declined</span>
                          )}
                          {quote.status === "pending" && (
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase bg-amber-50 text-amber-700 border border-amber-100">Pending</span>
                          )}
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => setSelectedQuote(quote)}
                              className="p-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded-lg transition-colors cursor-pointer"
                              title="Inspect RFP details"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => updateQuoteStatus(quote.id, "approved")}
                              disabled={quote.status === "approved"}
                              className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 disabled:opacity-40 rounded-lg transition-colors cursor-pointer"
                              title="Approve estimate proposal"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => updateQuoteStatus(quote.id, "rejected")}
                              disabled={quote.status === "rejected"}
                              className="p-1.5 bg-red-50 hover:bg-red-100 text-red-700 disabled:opacity-40 rounded-lg transition-colors cursor-pointer"
                              title="Decline request"
                            >
                              <Ban className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => deleteQuoteRequest(quote.id)}
                              className="p-1.5 bg-neutral-100 hover:bg-red-50 hover:text-red-600 text-neutral-400 rounded-lg transition-colors cursor-pointer"
                              title="Erase request"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CLIENTS DIRECTORY */}
        {activeTab === "users" && (
          <div className="space-y-6">
            {filteredUsers.length === 0 ? (
              <div className="py-16 text-center text-neutral-400 font-sans text-xs">
                No corporate clients found matching your search.
              </div>
            ) : (
              <div className="overflow-x-auto border border-neutral-100 rounded-2xl">
                <table className="w-full border-collapse text-left text-xs text-neutral-600 font-sans">
                  <thead className="bg-neutral-50 text-neutral-500 font-mono text-[10px] uppercase font-bold tracking-wider border-b border-neutral-100">
                    <tr>
                      <th className="p-4">User Details</th>
                      <th className="p-4">Corporation</th>
                      <th className="p-4">Contact Coordinates</th>
                      <th className="p-4">Default Billing Location</th>
                      <th className="p-4">Joined Date</th>
                      <th className="p-4">Role Clearance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredUsers.map((client) => (
                      <tr key={client.id} className="hover:bg-neutral-50/30 transition-colors">
                        <td className="p-4 flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center font-bold font-display text-sm">
                            {client.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-semibold text-neutral-900">{client.name}</div>
                            <div className="text-[10px] font-mono text-neutral-400">{client.id}</div>
                          </div>
                        </td>
                        <td className="p-4 font-medium text-neutral-900">{client.company}</td>
                        <td className="p-4 space-y-0.5">
                          <div className="flex items-center gap-1 text-neutral-700">
                            <Mail className="w-3 h-3 text-neutral-400 shrink-0" />
                            <span>{client.email}</span>
                          </div>
                          <div className="flex items-center gap-1 text-neutral-500 text-[10px]">
                            <Phone className="w-3 h-3 text-neutral-400 shrink-0" />
                            <span>{client.phone}</span>
                          </div>
                        </td>
                        <td className="p-4 max-w-xs truncate text-[11px] text-neutral-500" title={client.address}>
                          {client.address}
                        </td>
                        <td className="p-4 font-mono text-neutral-500">{client.joinedDate}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                            client.role === "admin" 
                              ? "bg-purple-50 text-purple-700 border border-purple-100" 
                              : "bg-blue-50 text-blue-700 border border-blue-100"
                          }`}>
                            {client.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: CONTACT ENQUIRIES */}
        {activeTab === "inquiries" && (
          <div className="space-y-6">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-neutral-400 font-bold">Contact Enquiries Register</h3>
            
            {filteredInquiries.length === 0 ? (
              <div className="py-12 text-center text-neutral-400 space-y-2">
                <p className="text-sm">No corporate enquiries match the active filters.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-neutral-100 text-neutral-400 font-mono font-bold uppercase tracking-wider">
                      <th className="p-4 pl-0">ID</th>
                      <th className="p-4">Contact Person</th>
                      <th className="p-4">Company</th>
                      <th className="p-4">Email / Phone</th>
                      <th className="p-4">Message</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 pr-0 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInquiries.map((inq: any) => (
                      <tr key={inq.id} className="border-b border-neutral-100/50 hover:bg-neutral-50/50 transition-colors">
                        <td className="p-4 pl-0 font-mono font-bold text-[#C5A059]">{inq.id}</td>
                        <td className="p-4 font-semibold text-neutral-900">{inq.fullName}</td>
                        <td className="p-4 font-semibold text-neutral-900">{inq.companyName || "N/A"}</td>
                        <td className="p-4 space-y-0.5">
                          <div className="flex items-center gap-1 text-neutral-600 text-xs">
                            <Mail className="w-3 h-3 text-neutral-400 shrink-0" />
                            <span className="font-mono text-neutral-600">{inq.email}</span>
                          </div>
                          <div className="flex items-center gap-1 text-neutral-500 text-[10px]">
                            <Phone className="w-3 h-3 text-neutral-400 shrink-0" />
                            <span className="text-neutral-500 font-mono">{inq.phone || "No Phone"}</span>
                          </div>
                        </td>
                        <td className="p-4 max-w-xs truncate text-neutral-600" title={inq.message}>{inq.message}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                            inq.status === "PENDING"
                              ? "bg-amber-50 text-amber-700 border border-amber-100"
                              : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                          }`}>
                            {inq.status}
                          </span>
                        </td>
                        <td className="p-4 pr-0 text-right">
                          {inq.status === "PENDING" && (
                            <button
                              onClick={() => handleUpdateInquiryStatus(inq.id, "REVIEWED")}
                              className="px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg font-bold font-mono transition-colors cursor-pointer text-[10px]"
                            >
                              Mark Reviewed
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      </div>


      {/* 4. DETAILS INSPECT POPAL DIALOG */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white border border-neutral-100 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 rounded-full blur-2xl" />

            <div className="flex items-start justify-between border-b border-neutral-100 pb-4">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#C5A059]">Inspect Corporate Request</span>
                <h3 className="font-display font-bold text-lg text-neutral-900">{selectedQuote.id.toUpperCase()}</h3>
              </div>
              <button
                onClick={() => setSelectedQuote(null)}
                className="p-1 rounded-lg hover:bg-neutral-100 text-neutral-400 hover:text-neutral-600 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs font-sans text-neutral-600">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-[9px] font-mono font-bold text-neutral-400 uppercase">Organization</span>
                  <span className="font-semibold text-neutral-900">{selectedQuote.companyName}</span>
                </div>
                <div>
                  <span className="block text-[9px] font-mono font-bold text-neutral-400 uppercase">Requestor</span>
                  <span className="font-semibold text-neutral-900">{selectedQuote.contactPerson}</span>
                </div>
                <div>
                  <span className="block text-[9px] font-mono font-bold text-neutral-400 uppercase">Coordinates</span>
                  <span className="font-medium text-neutral-900">{selectedQuote.phone}</span>
                </div>
                <div>
                  <span className="block text-[9px] font-mono font-bold text-neutral-400 uppercase">Business Email</span>
                  <span className="font-mono text-neutral-900">{selectedQuote.email}</span>
                </div>
              </div>

              <div className="border-t border-neutral-100 pt-3">
                <span className="block text-[9px] font-mono font-bold text-neutral-400 uppercase">Requested Merchandise</span>
                <span className="font-semibold text-neutral-900">{selectedQuote.productNeeded}</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-[9px] font-mono font-bold text-neutral-400 uppercase">Estimated Quantity</span>
                  <span className="font-bold text-neutral-900">{selectedQuote.estimatedQuantity} units</span>
                </div>
                <div>
                  <span className="block text-[9px] font-mono font-bold text-neutral-400 uppercase">Submitted Date</span>
                  <span className="font-mono text-neutral-900">{selectedQuote.date}</span>
                </div>
              </div>

              <div className="border-t border-neutral-100 pt-3 space-y-1">
                <span className="block text-[9px] font-mono font-bold text-neutral-400 uppercase">Request Message / Custom Guidelines</span>
                <p className="bg-neutral-50 p-3 rounded-xl border border-neutral-100 italic leading-relaxed text-neutral-500 text-[11px]">
                  "{selectedQuote.message}"
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-neutral-100">
              <button
                onClick={() => { updateQuoteStatus(selectedQuote.id, "rejected"); setSelectedQuote(null); }}
                className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Decline Proposal
              </button>
              <button
                onClick={() => { updateQuoteStatus(selectedQuote.id, "approved"); setSelectedQuote(null); }}
                className="px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Approve Proposal
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 5. BACKEND REST CONTROLLER ARCHITECTURE */}
      <div className="bg-neutral-950 text-white rounded-3xl p-6 sm:p-8 space-y-4 border border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl" />
        
        <div className="relative z-10 flex flex-wrap justify-between items-center gap-2">
          <h3 className="text-sm font-mono font-bold uppercase tracking-widest text-[#C5A059] flex items-center gap-2">
            <ServerCrash className="w-4 h-4 text-[#C5A059]" />
            <span>HQ Systems Rest Integration Guidelines</span>
          </h3>
          <span className="text-[10px] font-mono text-neutral-500">Admin Endpoints</span>
        </div>
        
        <p className="relative z-10 text-xs text-neutral-400 leading-relaxed max-w-3xl font-sans">
          In your Spring Boot backend (e.g. inside `AdminController.java`), protect these administrative endpoints under strict Spring Security roles like `hasRole("ADMIN")`. The endpoints would directly manage your database entities:
        </p>

        <div className="relative z-10 bg-neutral-900 text-neutral-300 p-4 rounded-xl font-mono text-[11px] overflow-x-auto space-y-2 border border-white/5">
          <p className="text-[#C5A059] font-bold">// Spring Boot Administrative REST Endpoints</p>
          <p><span className="text-blue-400">@RestController</span></p>
          <p><span className="text-blue-400">@RequestMapping</span>(<span className="text-emerald-400">"/api/admin"</span>)</p>
          <p><span className="text-blue-400">@PreAuthorize</span>(<span className="text-emerald-400">"hasRole('ADMIN')"</span>)</p>
          <p><span className="text-purple-400">public class</span> <span className="text-amber-300">AdminController</span> &#123;</p>
          <p className="pl-4"><span className="text-blue-400">@GetMapping</span>(<span className="text-emerald-400">"/quotes"</span>)</p>
          <p className="pl-4"><span className="text-purple-400">public</span> ResponseEntity&lt;List&lt;QuoteEntity&gt;&gt; <span className="text-teal-400">getAllQuotes</span>() &#123; ... &#125;</p>
          <p className="pl-4"><span className="text-blue-400">@PatchMapping</span>(<span className="text-emerald-400">"/quotes/&#123;id&#125;/status"</span>)</p>
          <p className="pl-4"><span className="text-purple-400">public</span> ResponseEntity&lt;QuoteEntity&gt; <span className="text-teal-400">updateStatus</span>(<span className="text-blue-400">@PathVariable</span> String id, <span className="text-blue-400">@RequestBody</span> StatusUpdateDTO dto) &#123; ... &#125;</p>
          <p>&#125;</p>
        </div>
      </div>

    </div>
  );
}
