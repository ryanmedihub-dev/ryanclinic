"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  FileText,
  LogOut,
  Database,
  Search,
  ExternalLink,
  Menu,
  X,
  AlertCircle,
} from "lucide-react";
import {
  BRANCHES,
  ARTICLES_DATA,
  FAQS_DATA,
  RESULTS_DATA,
  SITE_CONTACT,
} from "@/data/homeData";

export default function AdminDashboardClient({ adminEmail }) {
  const router = useRouter();
  const [tab, setTab] = useState("overview"); // "overview" | "leads" | "content"
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [branchQuery, setBranchQuery] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const filteredBranches = BRANCHES.filter(
    (b) =>
      b.name.toLowerCase().includes(branchQuery.toLowerCase()) ||
      b.address.toLowerCase().includes(branchQuery.toLowerCase())
  );

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "leads", label: "Leads & Callbacks", icon: Users },
    { id: "content", label: "Content Inventory (Read-Only)", icon: FileText },
  ];

  return (
    <div className="flex min-h-screen bg-[#f7f5f2] text-[#333333]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-[#302658] text-white lg:flex">
        <div className="flex h-16 items-center border-b border-white/10 px-5">
          <Image
            src="/images/clinic/logo.png"
            alt="Ryan Clinic Admin"
            width={125}
            height={32}
            className="h-7 w-auto object-contain"
          />
        </div>

        <nav aria-label="Admin Navigation" className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#e30a17] text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4 space-y-3">
          <div className="text-xs text-white/70 truncate" title={adminEmail}>
            Signed in as <strong className="text-white">{adminEmail}</strong>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-medium text-[#e5c76b] hover:underline"
          >
            View Public Site
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            disabled={loggingOut}
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white hover:bg-white/15"
          >
            <LogOut className="h-3.5 w-3.5" />
            {loggingOut ? "Signing Out…" : "Sign Out"}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#e0d8cf] bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Toggle admin menu"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="rounded-lg border border-[#e0d8cf] p-2 text-[#302658] lg:hidden"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#666666]">
                Admin / {navItems.find((n) => n.id === tab)?.label}
              </p>
              <h1 className="text-lg font-bold text-[#302658]">
                ClinicRyan Dashboard
              </h1>
            </div>
          </div>

          <button
            type="button"
            disabled={loggingOut}
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#e0d8cf] px-3 py-1.5 text-xs font-semibold text-[#302658] hover:bg-[#f7f5f2] lg:hidden"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </header>

        {/* Mobile Nav Drawer */}
        {mobileNavOpen && (
          <div className="border-b border-[#e0d8cf] bg-[#302658] p-3 text-white lg:hidden space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTab(item.id);
                    setMobileNavOpen(false);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium ${
                    tab === item.id ? "bg-[#e30a17]" : "hover:bg-white/10"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto space-y-6">
          {/* Database Integration Notice */}
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <div>
              <p className="font-bold">Persistence Not Configured</p>
              <p className="mt-0.5 leading-relaxed">
                No database is connected in this local repository. Lead metrics
                are marked unavailable rather than simulated, and callback
                submissions currently validate via <code>/api/leads</code> and
                hand off to WhatsApp.
              </p>
            </div>
          </div>

          {/* OVERVIEW TAB */}
          {tab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Total Leads", value: "Unavailable", note: "Requires DB" },
                  { label: "New / Unread Leads", value: "Unavailable", note: "Requires DB" },
                  { label: "Recent Callbacks", value: "0 stored", note: "WhatsApp handoff active" },
                  { label: "Verified Site Content", value: `${BRANCHES.length} Cities`, note: `${RESULTS_DATA.items.length} results · ${FAQS_DATA.items.length} FAQs` },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="rounded-2xl border border-[#e0d8cf] bg-white p-5 shadow-2xs"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      {card.label}
                    </p>
                    <p className="mt-2 font-display text-2xl font-bold text-[#302658]">
                      {card.value}
                    </p>
                    <p className="mt-1 text-xs text-[#666666]">{card.note}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-[#e0d8cf] bg-white p-6">
                <h2 className="text-base font-bold text-[#302658]">
                  Quick Administrative Actions
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => setTab("leads")}
                    className="rounded-xl border border-[#e0d8cf] bg-[#f7f5f2] p-4 text-left hover:border-[#302658]"
                  >
                    <p className="text-sm font-bold text-[#302658]">
                      Inspect Lead Integration
                    </p>
                    <p className="mt-1 text-xs text-[#666666]">
                      View callback endpoint status and DB requirements.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("content")}
                    className="rounded-xl border border-[#e0d8cf] bg-[#f7f5f2] p-4 text-left hover:border-[#302658]"
                  >
                    <p className="text-sm font-bold text-[#302658]">
                      Review Content Inventory
                    </p>
                    <p className="mt-1 text-xs text-[#666666]">
                      Read-only view of branches, articles, FAQs &amp; contacts.
                    </p>
                  </button>
                  <Link
                    href="/"
                    className="rounded-xl border border-[#e0d8cf] bg-[#f7f5f2] p-4 text-left hover:border-[#302658]"
                  >
                    <p className="text-sm font-bold text-[#302658]">
                      Preview Public Homepage
                    </p>
                    <p className="mt-1 text-xs text-[#666666]">
                      Inspect the live redesigned ClinicRyan landing page.
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* LEADS TAB */}
          {tab === "leads" && (
            <div className="rounded-2xl border border-[#e0d8cf] bg-white p-6 sm:p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff5ec] text-[#302658] border border-[#f3e3d3]">
                <Database className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-[#302658]">
                No Lead Database Connected
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-[#555555]">
                The callback form at <code>POST /api/leads</code> currently
                performs server-side validation, rate limiting, and honeypot
                filtering, then hands off the visitor to WhatsApp (
                {SITE_CONTACT.whatsappNumber}). Connect a database (e.g.,
                Postgres/MongoDB) and approve a <code>leads</code> table schema
                to enable persisted lead listing and status updates here.
              </p>
            </div>
          )}

          {/* CONTENT INVENTORY TAB (READ-ONLY) */}
          {tab === "content" && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-[#e0d8cf] bg-white p-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-base font-bold text-[#302658]">
                      Branches ({BRANCHES.length}) — Read-Only
                    </h2>
                    <p className="text-xs text-[#666666]">
                      Sourced from <code>src/data/homeData.js</code>. Editing
                      requires a database-backed CMS or code update.
                    </p>
                  </div>
                  <div className="relative w-full sm:w-64">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]" />
                    <input
                      type="search"
                      value={branchQuery}
                      onChange={(e) => setBranchQuery(e.target.value)}
                      placeholder="Filter branches…"
                      className="w-full rounded-xl border border-[#d6cfc7] bg-[#f7f5f2]/60 py-2 pl-9 pr-3 text-xs text-[#302658] focus:border-[#302658] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#e0d8cf] text-[#666666]">
                        <th className="py-2.5 pr-4 font-semibold">City</th>
                        <th className="py-2.5 pr-4 font-semibold">Route</th>
                        <th className="py-2.5 font-semibold">Address</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f3e3d3]">
                      {filteredBranches.map((b) => (
                        <tr key={b.name}>
                          <td className="py-2.5 pr-4 font-semibold text-[#302658]">
                            {b.name}
                          </td>
                          <td className="py-2.5 pr-4 font-mono text-[11px] text-[#555555]">
                            {b.href}
                          </td>
                          <td className="py-2.5 text-[#555555]">{b.address}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-[#e0d8cf] bg-white p-6">
                  <h2 className="text-base font-bold text-[#302658]">
                    Latest Articles ({ARTICLES_DATA.items.length}) — Read-Only
                  </h2>
                  <ul className="mt-4 divide-y divide-[#f3e3d3] text-xs">
                    {ARTICLES_DATA.items.map((a) => (
                      <li key={a.href} className="py-2.5">
                        <p className="font-semibold text-[#302658]">{a.title}</p>
                        <p className="mt-0.5 text-[#666666]">
                          {a.date} · <code>{a.href}</code>
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#e0d8cf] bg-white p-6">
                  <h2 className="text-base font-bold text-[#302658]">
                    Verified Contact &amp; CTAs — Read-Only
                  </h2>
                  <dl className="mt-4 space-y-2.5 text-xs">
                    <div>
                      <dt className="font-semibold text-[#666666]">Phone</dt>
                      <dd className="text-[#302658]">{SITE_CONTACT.phoneDisplay}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#666666]">WhatsApp</dt>
                      <dd className="text-[#302658]">{SITE_CONTACT.whatsappNumber}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#666666]">Email</dt>
                      <dd className="text-[#302658]">{SITE_CONTACT.email}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#666666]">FAQs Published</dt>
                      <dd className="text-[#302658]">
                        {FAQS_DATA.items.length} questions (synchronized with FAQPage JSON-LD)
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
