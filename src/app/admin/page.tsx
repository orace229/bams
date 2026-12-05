"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Shield, 
  Lock, 
  Mail, 
  Phone, 
  MessageSquare, 
  Search, 
  Filter, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  RefreshCw, 
  LogOut, 
  ExternalLink, 
  Copy, 
  Building2, 
  Sparkles, 
  Calendar, 
  Check, 
  Eye, 
  X,
  FileText
} from "lucide-react";
import type { StoredRequest } from "@/lib/types";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // Login Form States
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loginError, setLoginError] = useState<string>("");
  const [isSubmittingLogin, setIsSubmittingLogin] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [adminEmail, setAdminEmail] = useState<string>("");
  const [notesDraft, setNotesDraft] = useState<string>("");
  const [savingNotes, setSavingNotes] = useState<boolean>(false);

  // Dashboard States
  const [requests, setRequests] = useState<StoredRequest[]>([]);
  const [filteredRequests, setFilteredRequests] = useState<StoredRequest[]>([]);
  const [isFetchingRequests, setIsFetchingRequests] = useState<boolean>(false);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [urgencyFilter, setUrgencyFilter] = useState<string>("all");
  
  // Detail Modal
  const [selectedRequest, setSelectedRequest] = useState<StoredRequest | null>(null);
  const [copySuccess, setCopySuccess] = useState<string | null>(null);

  // Check auth session on mount
  useEffect(() => {
    // La session est vérifiée par le serveur (cookie httpOnly signé), jamais côté navigateur
    (async () => {
      try {
        const res = await fetch("/api/admin/auth");
        if (res.ok) {
          const data = await res.json();
          setAdminEmail(data.email || "");
          setIsAuthenticated(true);
          fetchRequests();
        }
      } catch {}
      setIsLoading(false);
    })();
  }, []);

  // Filter effect
  useEffect(() => {
    let result = [...requests];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.ref_id.toLowerCase().includes(q) ||
          r.client_name.toLowerCase().includes(q) ||
          r.client_phone.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.location.toLowerCase().includes(q)
      );
    }

    if (categoryFilter !== "all") {
      result = result.filter((r) => r.category === categoryFilter);
    }

    if (statusFilter !== "all") {
      result = result.filter((r) => r.status === statusFilter);
    }

    if (urgencyFilter !== "all") {
      result = result.filter((r) => r.urgency === urgencyFilter);
    }

    setFilteredRequests(result);
  }, [requests, searchQuery, categoryFilter, statusFilter, urgencyFilter]);

  const fetchRequests = async () => {
    setIsFetchingRequests(true);
    try {
      const res = await fetch("/api/admin/requests");
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (data.requests) {
        setRequests(data.requests);
      }
    } catch (err) {
      console.error("Error fetching requests:", err);
    } finally {
      setIsFetchingRequests(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingLogin(true);
    setLoginError("");

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setAdminEmail(data.email || email);
        setPassword("");
        setIsAuthenticated(true);
        fetchRequests();
      } else {
        setLoginError(data.error || "Email ou mot de passe incorrect");
      }
    } catch (err) {
      setLoginError("Erreur réseau lors de la connexion");
    } finally {
      setIsSubmittingLogin(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
    } catch (e) {}
    setIsAuthenticated(false);
    setRequests([]);
  };

  const handleStatusChange = async (ref_id: string, newStatus: StoredRequest["status"]) => {
    // Optimistic UI update
    setRequests((prev) =>
      prev.map((r) => (r.ref_id === ref_id ? { ...r, status: newStatus } : r))
    );
    if (selectedRequest && selectedRequest.ref_id === ref_id) {
      setSelectedRequest((prev) => prev ? { ...prev, status: newStatus } : null);
    }

    try {
      const res = await fetch("/api/admin/requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ref_id, status: newStatus }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    } catch (err) {
      console.error("Failed to update status on server:", err);
      fetchRequests();
    }
  };

  const openRequest = (req: StoredRequest) => {
    setSelectedRequest(req);
    setNotesDraft(req.admin_notes || "");
  };

  const saveNotes = async () => {
    if (!selectedRequest) return;
    setSavingNotes(true);
    try {
      const res = await fetch("/api/admin/requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ref_id: selectedRequest.ref_id, notes: notesDraft }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setRequests((prev) =>
        prev.map((r) => (r.ref_id === selectedRequest.ref_id ? { ...r, admin_notes: notesDraft } : r))
      );
      setSelectedRequest({ ...selectedRequest, admin_notes: notesDraft });
    } catch {
      alert("Impossible d'enregistrer la note. Réessayez.");
    } finally {
      setSavingNotes(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopySuccess(id);
    setTimeout(() => setCopySuccess(null), 2000);
  };

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case "conciergerie":
        return (
          <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-lg text-xs font-bold">
            <Sparkles className="w-3 h-3" />
            <span>Conciergerie &amp; Assistance</span>
          </span>
        );
      case "facility_management":
        return (
          <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-lg text-xs font-bold">
            <Building2 className="w-3 h-3" />
            <span>Facility Management</span>
          </span>
        );
      case "evenementiel":
        return (
          <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 border border-purple-200 px-2.5 py-1 rounded-lg text-xs font-bold">
            <Calendar className="w-3 h-3" />
            <span>Planification Événementielle</span>
          </span>
        );
      default:
        return (
          <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs font-semibold">
            {cat}
          </span>
        );
    }
  };

  const getUrgencyBadge = (urgency: string) => {
    switch (urgency) {
      case "urgent":
        return (
          <span className="bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded-md text-[11px] font-black uppercase tracking-wider flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
            Urgent (24h)
          </span>
        );
      case "standard":
        return (
          <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-md text-[11px] font-bold">
            Standard (48h)
          </span>
        );
      default:
        return (
          <span className="bg-slate-100 text-slate-700 border border-slate-200 px-2 py-0.5 rounded-md text-[11px] font-medium">
            Planifié
          </span>
        );
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <span className="bg-amber-100 text-amber-800 font-bold px-2.5 py-1 rounded-full text-xs flex items-center gap-1.5">
            <Clock className="w-3 h-3 text-amber-600" />
            En attente
          </span>
        );
      case "in_progress":
        return (
          <span className="bg-blue-100 text-blue-800 font-bold px-2.5 py-1 rounded-full text-xs flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            En cours
          </span>
        );
      case "completed":
        return (
          <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full text-xs flex items-center gap-1.5">
            <Check className="w-3 h-3 text-emerald-600" />
            Terminé
          </span>
        );
      case "cancelled":
        return (
          <span className="bg-slate-200 text-slate-600 font-medium px-2.5 py-1 rounded-full text-xs">
            Annulé
          </span>
        );
      default:
        return <span className="text-xs">{status}</span>;
    }
  };

  // Metrics calculation
  const totalCount = requests.length;
  const pendingCount = requests.filter((r) => r.status === "pending").length;
  const inProgressCount = requests.filter((r) => r.status === "in_progress").length;
  const completedCount = requests.filter((r) => r.status === "completed").length;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="flex items-center space-x-3 text-slate-600 text-sm font-bold">
          <RefreshCw className="w-5 h-5 animate-spin text-blue-600" />
          <span>Chargement de l&apos;espace administrateur...</span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 1 : LOGIN SCREEN
  // =========================================================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-100 via-white to-slate-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl">
          
          {/* Logo & Header */}
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-blue-50 border border-blue-200 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Espace Administrateur BAMS
            </h1>
            
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Supervision des demandes clients, coordination des interventions et Call Center dédié.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4 pt-2">
            
            {loginError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Email Administrateur
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@exemple.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Mot de passe
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-10 py-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 text-xs font-bold"
                >
                  {showPassword ? "Masquer" : "Afficher"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmittingLogin}
              className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl text-sm transition-all shadow-md shadow-blue-600/25 flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isSubmittingLogin ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Connexion en cours...</span>
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  <span>Se connecter à l&apos;administration</span>
                </>
              )}
            </button>
          </form>

          {/* Quick return link */}
          <div className="text-center pt-2 border-t border-slate-100">
            <Link
              href="/"
              className="text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors"
            >
              ← Retour au site public BAMS
            </Link>
          </div>

        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2 : FULL ADMIN DASHBOARD
  // =========================================================================
  return (
    <div className="min-h-screen bg-slate-100/70 pb-16">
      
      {/* Top Admin Navigation Header */}
      <header className="bg-slate-900 text-white sticky top-0 z-40 border-b border-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-white shadow-sm">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="font-black text-sm tracking-wide block">BAMS ADMIN</span>
              <span className="text-[10px] text-blue-400 font-bold block uppercase tracking-wider">
                Call Center &amp; Opérations
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center space-x-2 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-slate-300 font-medium">Connecté :</span>
              <span className="font-bold text-white">{adminEmail}</span>
            </div>

            <button
              onClick={fetchRequests}
              disabled={isFetchingRequests}
              title="Actualiser les demandes"
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${isFetchingRequests ? "animate-spin" : ""}`} />
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center space-x-1.5 bg-red-600/90 hover:bg-red-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        
        {/* Metric Cards Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <span className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider">Total Demandes</span>
            <p className="text-2xl sm:text-3xl font-black text-slate-900">{totalCount}</p>
            <span className="text-[10px] text-slate-500 block">Toutes les soumissions</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-amber-200 shadow-sm space-y-1 bg-amber-50/20">
            <span className="text-[11px] font-extrabold uppercase text-amber-700 tracking-wider flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              En attente
            </span>
            <p className="text-2xl sm:text-3xl font-black text-amber-800">{pendingCount}</p>
            <span className="text-[10px] text-amber-600 block">Nécessite qualification</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-blue-200 shadow-sm space-y-1 bg-blue-50/20">
            <span className="text-[11px] font-extrabold uppercase text-blue-700 tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              En cours
            </span>
            <p className="text-2xl sm:text-3xl font-black text-blue-800">{inProgressCount}</p>
            <span className="text-[10px] text-blue-600 block">Intervention déployée</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm space-y-1 bg-emerald-50/20">
            <span className="text-[11px] font-extrabold uppercase text-emerald-700 tracking-wider flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" />
              Terminées
            </span>
            <p className="text-2xl sm:text-3xl font-black text-emerald-800">{completedCount}</p>
            <span className="text-[10px] text-emerald-600 block">Dossiers clôturés</span>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Rechercher par Référence, Client, Téléphone, Zone ou mot-clé..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-600 font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 text-xs"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="all">Toutes les offres</option>
                <option value="conciergerie">✨ Conciergerie &amp; Assistance</option>
                <option value="facility_management">🏢 Facility Management</option>
                <option value="evenementiel">🎉 Planification Événementielle</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">⏳ En attente</option>
                <option value="in_progress">🛠️ En cours</option>
                <option value="completed">✅ Terminé</option>
                <option value="cancelled">❌ Annulé</option>
              </select>

              <select
                value={urgencyFilter}
                onChange={(e) => setUrgencyFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="all">Toutes urgences</option>
                <option value="urgent">🔥 Urgent (24h)</option>
                <option value="standard">Standard (48h)</option>
                <option value="planned">Planifié</option>
              </select>
            </div>

          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
            <span>
              Affichage de <strong>{filteredRequests.length}</strong> demande(s) sur {totalCount} au total
            </span>
            {(searchQuery || categoryFilter !== "all" || statusFilter !== "all" || urgencyFilter !== "all") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setCategoryFilter("all");
                  setStatusFilter("all");
                  setUrgencyFilter("all");
                }}
                className="text-blue-600 hover:underline font-bold"
              >
                Réinitialiser les filtres
              </button>
            )}
          </div>

        </div>

        {/* Requests Table / Cards */}
        {totalCount === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4 shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto border border-blue-100">
              <Shield className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-800">Aucune demande pour le moment</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Les demandes envoyées depuis le formulaire public apparaîtront ici en temps réel.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/demande"
                target="_blank"
                className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-md transition-all"
              >
                <span>Ouvrir le formulaire public (/demande) ➔</span>
              </Link>
            </div>
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <FileText className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-black text-slate-700">Aucune demande trouvée</h3>
            <p className="text-xs text-slate-400">
              Aucun dossier ne correspond à vos critères de recherche actuels.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredRequests.map((req) => {
              const cleanPhone = req.client_phone.replace(/[^0-9+]/g, "");
              const waText = `Bonjour ${req.client_name}, je suis le coordinateur BAMS. Je vous contacte au sujet de votre demande *${req.ref_id}* concernant : ${req.description.slice(0, 80)}...`;
              const waUrl = `https://wa.me/${cleanPhone.replace("+", "")}?text=${encodeURIComponent(waText)}`;

              return (
                <div
                  key={req.ref_id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-blue-400 transition-all space-y-4"
                >
                  {/* Top Bar of Request */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-slate-100">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-black text-xs bg-slate-900 text-white px-3 py-1 rounded-lg">
                        {req.ref_id}
                      </span>
                      {getCategoryBadge(req.category)}
                      {getUrgencyBadge(req.urgency)}
                      <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-0.5 rounded-md capitalize">
                        📍 {req.location}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="text-[11px] text-slate-400">
                        {new Date(req.created_at).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      {getStatusBadge(req.status)}
                    </div>
                  </div>

                  {/* Middle Section: Client info & Request detail */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                    
                    {/* Client Box (4 cols) */}
                    <div className="lg:col-span-4 space-y-2 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase text-slate-400 block tracking-wider">Demandeur</span>
                        <h4 className="text-sm font-black text-slate-900">{req.client_name}</h4>
                      </div>

                      <div className="space-y-1 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-slate-700">{req.client_phone}</span>
                          <button
                            onClick={() => copyToClipboard(req.client_phone, req.ref_id + "-phone")}
                            className="text-slate-400 hover:text-slate-600 text-[10px]"
                            title="Copier le numéro"
                          >
                            {copySuccess === req.ref_id + "-phone" ? "Copié !" : <Copy className="w-3 h-3" />}
                          </button>
                        </div>
                        {req.client_email && (
                          <p className="text-slate-500 text-[11px] truncate">{req.client_email}</p>
                        )}
                        <p className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">
                          Canal : {req.preferred_contact}
                        </p>
                      </div>

                      {/* Direct Action Buttons for this client */}
                      <div className="pt-2 flex items-center gap-2 border-t border-slate-200">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2 px-3 rounded-lg flex items-center justify-center space-x-1.5 transition-colors shadow-sm"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>

                        <a
                          href={`tel:${cleanPhone}`}
                          className="bg-slate-900 hover:bg-black text-white font-bold text-xs py-2 px-3 rounded-lg flex items-center justify-center space-x-1 transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Appel</span>
                        </a>
                      </div>
                    </div>

                    {/* Needs Description & Actions (8 cols) */}
                    <div className="lg:col-span-8 space-y-3 flex flex-col justify-between h-full">
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-extrabold uppercase text-slate-400 block tracking-wider">
                          Détail du besoin formulé
                        </span>
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-normal bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                          {req.description}
                        </p>
                      </div>

                      {/* Status changer & modal trigger */}
                      <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-bold text-slate-600">Changer statut :</span>
                          <select
                            value={req.status}
                            onChange={(e) => handleStatusChange(req.ref_id, e.target.value as any)}
                            className="bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 outline-none focus:ring-2 focus:ring-blue-600 shadow-sm"
                          >
                            <option value="pending">⏳ En attente</option>
                            <option value="in_progress">🛠️ En cours d&apos;intervention</option>
                            <option value="completed">✅ Terminé</option>
                            <option value="cancelled">❌ Annulé</option>
                          </select>
                        </div>

                        <button
                          onClick={() => openRequest(req)}
                          className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Fiche complète &amp; Notes ➔</span>
                        </button>
                      </div>

                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        )}

      </main>

      {/* Detail Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <span className="font-mono font-black text-sm bg-blue-600 text-white px-3 py-1 rounded-lg">
                  {selectedRequest.ref_id}
                </span>
                {getStatusBadge(selectedRequest.status)}
              </div>
              <button
                onClick={() => setSelectedRequest(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <span className="font-bold text-slate-400 uppercase text-[10px] block">Offre BAMS</span>
                <p className="font-bold text-slate-900 text-sm">{selectedRequest.category}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl">
                <div>
                  <span className="font-bold text-slate-400 uppercase text-[10px] block">Urgence</span>
                  <p className="font-bold text-slate-800 capitalize">{selectedRequest.urgency}</p>
                </div>
                <div>
                  <span className="font-bold text-slate-400 uppercase text-[10px] block">Zone d&apos;intervention</span>
                  <p className="font-bold text-slate-800 capitalize">{selectedRequest.location}</p>
                </div>
              </div>

              <div>
                <span className="font-bold text-slate-400 uppercase text-[10px] block">Coordonnées Client</span>
                <p className="font-bold text-slate-900 text-sm">{selectedRequest.client_name}</p>
                <p className="text-slate-700">{selectedRequest.client_phone}</p>
                {selectedRequest.client_email && <p className="text-slate-500">{selectedRequest.client_email}</p>}
              </div>

              <div>
                <span className="font-bold text-slate-400 uppercase text-[10px] block">Description complète</span>
                <p className="text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed font-normal">
                  {selectedRequest.description}
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl space-y-2">
                <span className="font-bold text-blue-900 uppercase text-[10px] block">Notes internes BAMS</span>
                <textarea
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  rows={4}
                  maxLength={5000}
                  placeholder="Prestataire assigné, point d'avancement, rappel client..."
                  className="w-full bg-white border border-blue-200 rounded-lg p-2 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  onClick={saveNotes}
                  disabled={savingNotes || notesDraft === (selectedRequest.admin_notes || "")}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-xs disabled:opacity-40"
                >
                  {savingNotes ? "Enregistrement..." : "Enregistrer la note"}
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
              <button
                onClick={() => setSelectedRequest(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-bold text-xs transition-colors"
              >
                Fermer
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
