"use client";

import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  BookMarked,
  CalendarClock,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Globe,
  ImagePlus,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Send,
  Settings,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { setStoredAdminToken, webAdminApi } from "@/lib/adminApi";

type AdminTab = "overview" | "posts" | "docs" | "newsletter" | "contacts" | "settings";
type PublishStatus = "draft" | "scheduled" | "published";

interface OverviewStats {
  totalPosts: number;
  publishedPosts: number;
  draftPosts: number;
  scheduledPosts: number;
  totalDocs: number;
  publishedDocs: number;
  totalSubscribers: number;
  totalLeads: number;
  newLeads: number;
}

interface AdminPost {
  _id: string;
  title: string;
  slug: string;
  locale: "bn" | "en";
  category: "guides" | "comparisons" | "case-studies" | "tutorials";
  excerpt: string;
  primaryKeyword: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  readingTimeMinutes: number;
  sections: Array<{ heading: string; blocks: Array<{ type: string; text?: string }> }>;
  faqs: Array<{ question: string; answer: string }>;
  status?: PublishStatus;
  isPublished: boolean;
  scheduledAt?: string | null;
  updatedAt: string;
}

interface AdminDoc {
  _id: string;
  title: string;
  slug: string;
  locale: "bn" | "en";
  category: string;
  summary: string;
  content: string;
  order: number;
  featuredImage?: string;
  status: PublishStatus;
  isPublished: boolean;
  scheduledAt?: string | null;
  updatedAt: string;
}

interface AdminSubscriber {
  _id: string;
  email: string;
  name?: string;
  locale: "bn" | "en";
  source: string;
  isActive: boolean;
  createdAt: string;
}

interface AdminLead {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  institutionName?: string;
  institutionType: string;
  source: string;
  message?: string;
  status: "new" | "contacted" | "demo_scheduled" | "converted";
  replies?: Array<{ message: string; sentAt: string; sentBy: string }>;
  createdAt: string;
}

interface AdminSettings {
  siteName: string;
  siteTagline?: string;
  logoUrl?: string;
  faviconUrl?: string;
  defaultTitleBn: string;
  defaultTitleEn: string;
  defaultDescriptionBn: string;
  defaultDescriptionEn: string;
  defaultKeywords?: string[];
  allowIndexing: boolean;
  gtmId?: string;
  whatsappNumber?: string;
  supportEmail?: string;
  facebookUrl?: string;
  youtubeUrl?: string;
  linkedinUrl?: string;
  footerCopyright?: string;
  smtpEnabled: boolean;
  smtpHost?: string;
  smtpPort?: number;
  smtpSecure?: boolean;
  smtpUser?: string;
  smtpPass?: string;
  smtpFromName?: string;
  smtpFromEmail?: string;
}

function Shimmer({ className = "h-24 w-full" }: { className?: string }) {
  return <div className={`animate-pulse rounded-2xl bg-slate-800/70 ${className}`} />;
}

export default function WebAdminPortalApp({ portalSlug }: { portalSlug: string }) {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  // Login form
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Navigation
  const [tab, setTab] = useState<AdminTab>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Data state
  const [loadingTab, setLoadingTab] = useState(false);
  const [overview, setOverview] = useState<{ stats: OverviewStats; recentLeads: AdminLead[] } | null>(null);
  const [posts, setPosts] = useState<AdminPost[]>([]);
  const [docs, setDocs] = useState<AdminDoc[]>([]);
  const [subscribers, setSubscribers] = useState<AdminSubscriber[]>([]);
  const [leads, setLeads] = useState<AdminLead[]>([]);
  const [settings, setSettings] = useState<AdminSettings | null>(null);

  // Post Editor
  const [showPostEditor, setShowPostEditor] = useState(false);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [postTitle, setPostTitle] = useState("");
  const [postSlug, setPostSlug] = useState("");
  const [postLocale, setPostLocale] = useState<"bn" | "en">("bn");
  const [postCategory, setPostCategory] = useState<"guides" | "comparisons" | "case-studies" | "tutorials">("guides");
  const [postExcerpt, setPostExcerpt] = useState("");
  const [postKeyword, setPostKeyword] = useState("");
  const [postImage, setPostImage] = useState("");
  const [postBody, setPostBody] = useState("");
  const [postStatus, setPostStatus] = useState<PublishStatus>("draft");
  const [postScheduledAt, setPostScheduledAt] = useState("");
  const [savingPost, setSavingPost] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);

  // Doc Editor
  const [showDocEditor, setShowDocEditor] = useState(false);
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [docTitle, setDocTitle] = useState("");
  const [docSlug, setDocSlug] = useState("");
  const [docLocale, setDocLocale] = useState<"bn" | "en">("bn");
  const [docCategory, setDocCategory] = useState("Getting Started");
  const [docSummary, setDocSummary] = useState("");
  const [docContent, setDocContent] = useState("");
  const [docOrder, setDocOrder] = useState("0");
  const [docStatus, setDocStatus] = useState<PublishStatus>("published");
  const [docScheduledAt, setDocScheduledAt] = useState("");
  const [savingDoc, setSavingDoc] = useState(false);

  // Newsletter Broadcast
  const [nlSubject, setNlSubject] = useState("");
  const [nlMessage, setNlMessage] = useState("");
  const [sendingNl, setSendingNl] = useState(false);

  // Contact Reply
  const [replyLeadId, setReplyLeadId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [sendingReply, setSendingReply] = useState(false);

  // Settings Save & Test SMTP
  const [smtpPassInput, setSmtpPassInput] = useState("");
  const [savingSettings, setSavingSettings] = useState(false);
  const [testingSmtp, setTestingSmtp] = useState(false);
  const [pingingIndexNow, setPingingIndexNow] = useState(false);

  useEffect(() => {
    let active = true;
    const check = async () => {
      try {
        const res = await webAdminApi.get<{ user: { email: string } }>("/admin/session");
        if (active && res.data?.user?.email) {
          setAdminEmail(res.data.user.email);
        }
      } catch {
        if (active) setAdminEmail(null);
      } finally {
        if (active) setCheckingAuth(false);
      }
    };
    void check();
    return () => {
      active = false;
    };
  }, []);

  const loadTabData = useCallback(async (targetTab: AdminTab) => {
    setLoadingTab(true);
    try {
      if (targetTab === "overview") {
        const res = await webAdminApi.get<{ stats: OverviewStats; recentLeads: AdminLead[] }>("/admin/overview");
        setOverview(res.data || null);
      } else if (targetTab === "posts") {
        const res = await webAdminApi.get<AdminPost[]>("/admin/posts");
        setPosts(res.data || []);
      } else if (targetTab === "docs") {
        const res = await webAdminApi.get<AdminDoc[]>("/admin/docs");
        setDocs(res.data || []);
      } else if (targetTab === "newsletter") {
        const res = await webAdminApi.get<AdminSubscriber[]>("/admin/newsletter");
        setSubscribers(res.data || []);
      } else if (targetTab === "contacts") {
        const res = await webAdminApi.get<AdminLead[]>("/admin/leads");
        setLeads(res.data || []);
      } else if (targetTab === "settings") {
        const res = await webAdminApi.get<AdminSettings>("/admin/settings");
        setSettings(res.data || null);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setLoadingTab(false);
    }
  }, []);

  useEffect(() => {
    if (adminEmail) {
      void loadTabData(tab);
    }
  }, [adminEmail, tab, loadTabData]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    try {
      const res = await webAdminApi.post<{ token: string; user: { email: string } }>("/admin/login", {
        email: loginEmail.trim(),
        password: loginPassword,
      });
      if (res.data?.token) setStoredAdminToken(res.data.token);
      setAdminEmail(res.data?.user?.email || loginEmail.trim());
      setLoginPassword("");
      toast.success("Welcome back to ShikhaiBD CMS!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Invalid credentials");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await webAdminApi.post("/admin/logout");
    } catch {
      // ignore
    }
    setStoredAdminToken(null);
    setAdminEmail(null);
    toast.success("Signed out safely.");
  };

  const handleUploadImage = async (
    e: ChangeEvent<HTMLInputElement>,
    onUrl: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    try {
      const uploaded = await webAdminApi.uploadImage(file);
      onUrl(uploaded.url);
      toast.success("Image uploaded!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Image upload failed");
    } finally {
      setUploadingImg(false);
      e.target.value = "";
    }
  };

  const openNewPost = () => {
    setEditingPostId(null);
    setPostTitle("");
    setPostSlug("");
    setPostLocale("bn");
    setPostCategory("guides");
    setPostExcerpt("");
    setPostKeyword("");
    setPostImage("");
    setPostBody("");
    setPostStatus("draft");
    setPostScheduledAt("");
    setShowPostEditor(true);
  };

  const openEditPost = (p: AdminPost) => {
    setEditingPostId(p._id);
    setPostTitle(p.title);
    setPostSlug(p.slug);
    setPostLocale(p.locale);
    setPostCategory(p.category);
    setPostExcerpt(p.excerpt);
    setPostKeyword(p.primaryKeyword);
    setPostImage(p.featuredImage || "");
    const firstBody = p.sections
      ?.map((s) => `## ${s.heading}\n${s.blocks.map((b) => b.text || "").join("\n")}`)
      .join("\n\n");
    setPostBody(firstBody || "");
    setPostStatus(p.status || (p.isPublished ? "published" : "draft"));
    setPostScheduledAt(p.scheduledAt ? p.scheduledAt.slice(0, 16) : "");
    setShowPostEditor(true);
  };

  const handleSavePost = async (targetStatus: PublishStatus) => {
    if (!postTitle.trim()) {
      toast.error("Post title is required.");
      return;
    }
    if (targetStatus === "scheduled" && !postScheduledAt) {
      toast.error("Please choose a schedule date & time.");
      return;
    }
    setSavingPost(true);
    try {
      const sections = postBody
        .split(/\n##\s+/)
        .map((chunk, idx) => {
          const lines = chunk.trim().split("\n");
          const heading = idx === 0 && !postBody.trim().startsWith("## ")
            ? "Overview"
            : lines.shift()?.replace(/^##\s*/, "").trim() || "Section";
          const text = lines.join("\n").trim();
          return {
            heading,
            blocks: text ? [{ type: "paragraph", text }] : [],
          };
        })
        .filter((s) => s.blocks.length > 0);

      const payload = {
        title: postTitle.trim(),
        slug: postSlug.trim() || undefined,
        locale: postLocale,
        category: postCategory,
        excerpt: postExcerpt.trim() || postTitle.trim(),
        primaryKeyword: postKeyword.trim() || postTitle.trim(),
        featuredImage: postImage.trim(),
        sections,
        status: targetStatus,
        scheduledAt: targetStatus === "scheduled" ? postScheduledAt : null,
      };

      if (editingPostId) {
        await webAdminApi.patch(`/admin/posts/${editingPostId}`, payload);
      } else {
        await webAdminApi.post("/admin/posts", payload);
      }
      toast.success(
        targetStatus === "published"
          ? "Post published!"
          : targetStatus === "scheduled"
            ? "Post scheduled!"
            : "Draft saved!"
      );
      setShowPostEditor(false);
      await loadTabData("posts");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save post");
    } finally {
      setSavingPost(false);
    }
  };

  const handleDeletePost = async (id: string) => {
    try {
      await webAdminApi.delete(`/admin/posts/${id}`);
      toast.success("Post deleted.");
      setPosts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    }
  };

  const openNewDoc = () => {
    setEditingDocId(null);
    setDocTitle("");
    setDocSlug("");
    setDocLocale("bn");
    setDocCategory("Getting Started");
    setDocSummary("");
    setDocContent("");
    setDocOrder("0");
    setDocStatus("published");
    setDocScheduledAt("");
    setShowDocEditor(true);
  };

  const openEditDoc = (d: AdminDoc) => {
    setEditingDocId(d._id);
    setDocTitle(d.title);
    setDocSlug(d.slug);
    setDocLocale(d.locale);
    setDocCategory(d.category);
    setDocSummary(d.summary);
    setDocContent(d.content);
    setDocOrder(String(d.order || 0));
    setDocStatus(d.status || (d.isPublished ? "published" : "draft"));
    setDocScheduledAt(d.scheduledAt ? d.scheduledAt.slice(0, 16) : "");
    setShowDocEditor(true);
  };

  const handleSaveDoc = async (targetStatus: PublishStatus) => {
    if (!docTitle.trim() || docContent.trim().length < 10) {
      toast.error("Doc title and content (min 10 chars) are required.");
      return;
    }
    setSavingDoc(true);
    try {
      const payload = {
        title: docTitle.trim(),
        slug: docSlug.trim() || undefined,
        locale: docLocale,
        category: docCategory.trim() || "Getting Started",
        summary: docSummary.trim(),
        content: docContent.trim(),
        order: Number(docOrder) || 0,
        status: targetStatus,
        scheduledAt: targetStatus === "scheduled" ? docScheduledAt : null,
      };
      if (editingDocId) {
        await webAdminApi.patch(`/admin/docs/${editingDocId}`, payload);
      } else {
        await webAdminApi.post("/admin/docs", payload);
      }
      toast.success("Documentation guide saved!");
      setShowDocEditor(false);
      await loadTabData("docs");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save doc");
    } finally {
      setSavingDoc(false);
    }
  };

  const handleDeleteDoc = async (id: string) => {
    try {
      await webAdminApi.delete(`/admin/docs/${id}`);
      toast.success("Doc deleted.");
      setDocs((prev) => prev.filter((d) => d._id !== id));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    }
  };

  const handleSendNewsletter = async (e: FormEvent) => {
    e.preventDefault();
    setSendingNl(true);
    try {
      const res = await webAdminApi.post<{ sentCount: number }>("/admin/newsletter/send", {
        subject: nlSubject.trim(),
        message: nlMessage.trim(),
      });
      toast.success(res.message || "Newsletter sent!");
      setNlSubject("");
      setNlMessage("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send newsletter");
    } finally {
      setSendingNl(false);
    }
  };

  const handleExportSubscribersCsv = () => {
    const csv = [
      "Email,Name,Locale,Source,SubscribedAt",
      ...subscribers.map(
        (s) =>
          `"${s.email}","${(s.name || "").replace(/"/g, '""')}","${s.locale}","${s.source}","${s.createdAt}"`
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shikhaibd-newsletter-subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSendLeadReply = async (leadId: string) => {
    if (replyText.trim().length < 3) {
      toast.error("Please write a reply message.");
      return;
    }
    setSendingReply(true);
    try {
      await webAdminApi.post(`/admin/leads/${leadId}/reply`, {
        message: replyText.trim(),
      });
      toast.success("Reply email sent via SMTP!");
      setReplyLeadId(null);
      setReplyText("");
      await loadTabData("contacts");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send reply");
    } finally {
      setSendingReply(false);
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSavingSettings(true);
    try {
      const payload = {
        ...settings,
        ...(smtpPassInput.trim() ? { smtpPass: smtpPassInput.trim() } : {}),
      };
      const res = await webAdminApi.patch<AdminSettings>("/admin/settings", payload);
      if (res.data) setSettings(res.data);
      setSmtpPassInput("");
      toast.success("Site & SMTP settings saved!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save settings");
    } finally {
      setSavingSettings(false);
    }
  };

  const handleTestSmtp = async () => {
    setTestingSmtp(true);
    try {
      const res = await webAdminApi.post("/admin/settings/test-smtp", {
        to: settings?.supportEmail || adminEmail || undefined,
      });
      toast.success(res.message || "SMTP test email sent!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "SMTP test failed");
    } finally {
      setTestingSmtp(false);
    }
  };

  const handleIndexNow = async () => {
    setPingingIndexNow(true);
    try {
      const res = await webAdminApi.post("/admin/indexnow", {});
      toast.success(res.message || "IndexNow ping completed!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "IndexNow ping failed");
    } finally {
      setPingingIndexNow(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="dark-surface relative z-[70] min-h-screen bg-slate-950 p-6 sm:p-10">
        <div className="mx-auto max-w-5xl space-y-4">
          <Shimmer className="h-14 w-64" />
          <div className="grid gap-4 sm:grid-cols-3">
            <Shimmer className="h-32" />
            <Shimmer className="h-32" />
            <Shimmer className="h-32" />
          </div>
        </div>
      </div>
    );
  }

  // FOUNDER LOGIN SCREEN
  if (!adminEmail) {
    return (
      <div className="dark-surface relative z-[70] flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12 text-slate-100">
        <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/90 p-7 shadow-2xl">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                Private CMS Studio
              </p>
              <h1 className="text-lg font-bold text-white">ShikhaiBD Web Admin</h1>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300">Admin Email</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@shikhaibd.com"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-300">Password</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••••••"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
            >
              {loggingIn ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
              {loggingIn ? "Signing In..." : "Sign In to Web CMS"}
            </button>
          </form>

          <p className="mt-5 text-center text-[11px] text-slate-500">
            Protected private route (<code>/{portalSlug}</code>) • noindex, nofollow
          </p>
        </div>
      </div>
    );
  }

  const navItems: Array<{ id: AdminTab; label: string; icon: typeof LayoutDashboard }> = [
    { id: "overview", label: "Dashboard", icon: LayoutDashboard },
    { id: "posts", label: "Blog Posts", icon: FileText },
    { id: "docs", label: "Docs Guides", icon: BookMarked },
    { id: "newsletter", label: "Newsletter", icon: Mail },
    { id: "contacts", label: "Contact Inbox", icon: MessageSquare },
    { id: "settings", label: "Site & SMTP", icon: Settings },
  ];

  return (
    <div className="dark-surface relative z-[70] flex min-h-screen bg-slate-950 text-slate-100">
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-slate-800 bg-slate-900/90 p-4 lg:sticky lg:top-0 lg:flex lg:h-screen">
        <div>
          <div className="mb-6 flex items-center gap-2.5 px-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-white">ShikhaiBD CMS</p>
              <p className="truncate text-[11px] text-slate-400">{adminEmail}</p>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                  tab === id
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "text-slate-400 hover:bg-slate-800/60 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>
        </div>

        <div className="space-y-2 border-t border-slate-800 pt-4">
          <Link
            href="/"
            target="_blank"
            className="flex w-full items-center gap-2 rounded-xl border border-slate-800 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Live Website
          </Link>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800 bg-slate-900/95 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="rounded-lg border border-slate-700 p-2 text-slate-300 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <h2 className="text-sm font-bold text-white sm:text-base">
              {navItems.find((n) => n.id === tab)?.label}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadTabData(tab)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/25"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </header>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="border-b border-slate-800 bg-slate-900 p-3 lg:hidden">
            <div className="grid grid-cols-2 gap-1.5">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setTab(id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold ${
                    tab === id
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {loadingTab ? (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Shimmer className="h-28" />
                <Shimmer className="h-28" />
                <Shimmer className="h-28" />
                <Shimmer className="h-28" />
              </div>
              <Shimmer className="h-64" />
            </div>
          ) : (
            <>
              {/* TAB 1: OVERVIEW */}
              {tab === "overview" && overview && (
                <div className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
                      <p className="text-xs text-slate-400">Blog Posts</p>
                      <p className="mt-1 text-2xl font-bold text-white">{overview.stats.totalPosts}</p>
                      <p className="mt-1 text-[11px] text-emerald-400">
                        {overview.stats.publishedPosts} live • {overview.stats.draftPosts} draft • {overview.stats.scheduledPosts} scheduled
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
                      <p className="text-xs text-slate-400">Docs Guides</p>
                      <p className="mt-1 text-2xl font-bold text-white">{overview.stats.totalDocs}</p>
                      <p className="mt-1 text-[11px] text-cyan-400">{overview.stats.publishedDocs} published</p>
                    </div>
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
                      <p className="text-xs text-slate-400">Newsletter Subscribers</p>
                      <p className="mt-1 text-2xl font-bold text-white">{overview.stats.totalSubscribers}</p>
                      <p className="mt-1 text-[11px] text-slate-400">Active mailing list</p>
                    </div>
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
                      <p className="text-xs text-slate-400">Contact &amp; Demo Leads</p>
                      <p className="mt-1 text-2xl font-bold text-white">{overview.stats.totalLeads}</p>
                      <p className="mt-1 text-[11px] text-amber-400">{overview.stats.newLeads} new unread</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
                    <div>
                      <h3 className="text-sm font-bold text-white">IndexNow Instant SEO Ping</h3>
                      <p className="mt-0.5 text-xs text-emerald-200/80">
                        Notify Bing, Yandex &amp; search engines instantly after publishing new articles.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={pingingIndexNow}
                      onClick={() => void handleIndexNow()}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
                    >
                      {pingingIndexNow ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Globe className="h-3.5 w-3.5" />}
                      Ping IndexNow Now
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: BLOG POSTS */}
              {tab === "posts" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-400">
                      Manage Bangla (`/blog`) &amp; English (`/en/blog`) articles with Draft, Schedule, and Publish.
                    </p>
                    <button
                      type="button"
                      onClick={openNewPost}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                    >
                      <Plus className="h-4 w-4" />
                      New Blog Post
                    </button>
                  </div>

                  {showPostEditor ? (
                    <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-white">
                          {editingPostId ? "Edit Blog Post" : "Create New Blog Post"}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setShowPostEditor(false)}
                          className="cursor-pointer rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300"
                        >
                          Cancel
                        </button>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <input
                          value={postTitle}
                          onChange={(e) => setPostTitle(e.target.value)}
                          placeholder="Article Title (H1)"
                          className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                        />
                        <input
                          value={postSlug}
                          onChange={(e) => setPostSlug(e.target.value)}
                          placeholder="URL Slug (auto-generated if blank)"
                          className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                        />
                        <select
                          value={postLocale}
                          onChange={(e) => setPostLocale(e.target.value as "bn" | "en")}
                          className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                        >
                          <option value="bn">Bangla (/blog)</option>
                          <option value="en">English (/en/blog)</option>
                        </select>
                        <select
                          value={postCategory}
                          onChange={(e) => setPostCategory(e.target.value as AdminPost["category"])}
                          className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                        >
                          <option value="guides">Guides</option>
                          <option value="tutorials">Tutorials</option>
                          <option value="comparisons">Comparisons</option>
                          <option value="case-studies">Case Studies</option>
                        </select>
                        <input
                          value={postKeyword}
                          onChange={(e) => setPostKeyword(e.target.value)}
                          placeholder="Primary SEO Keyword"
                          className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                        />
                        <div className="flex gap-2">
                          <input
                            value={postImage}
                            onChange={(e) => setPostImage(e.target.value)}
                            placeholder="Featured Image URL"
                            className="h-10 flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                          />
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 text-xs font-semibold text-white hover:bg-slate-700">
                            {uploadingImg ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ImagePlus className="h-3.5 w-3.5" />}
                            Upload
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => void handleUploadImage(e, setPostImage)}
                            />
                          </label>
                        </div>
                      </div>

                      <textarea
                        rows={2}
                        value={postExcerpt}
                        onChange={(e) => setPostExcerpt(e.target.value)}
                        placeholder="Short SEO Meta Description / Excerpt..."
                        className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-white"
                      />

                      <textarea
                        rows={8}
                        value={postBody}
                        onChange={(e) => setPostBody(e.target.value)}
                        placeholder="Write article content... Use ## Heading for H2 sections."
                        className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 font-mono text-xs text-white"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="text-xs text-slate-400">Schedule Time (optional):</label>
                          <input
                            type="datetime-local"
                            value={postScheduledAt}
                            onChange={(e) => setPostScheduledAt(e.target.value)}
                            className="h-9 rounded-lg border border-slate-700 bg-slate-950 px-2.5 text-xs text-white"
                          />
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={savingPost}
                            onClick={() => void handleSavePost("draft")}
                            className="cursor-pointer rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-700"
                          >
                            Save Draft
                          </button>
                          <button
                            type="button"
                            disabled={savingPost}
                            onClick={() => void handleSavePost("scheduled")}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-amber-500/40 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/25"
                          >
                            <CalendarClock className="h-3.5 w-3.5" />
                            Schedule
                          </button>
                          <button
                            type="button"
                            disabled={savingPost}
                            onClick={() => void handleSavePost("published")}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Publish Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {posts.length === 0 ? (
                        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-10 text-center text-sm text-slate-400">
                          No CMS blog posts yet. Click &ldquo;New Blog Post&rdquo; to publish your first article!
                        </div>
                      ) : (
                        posts.map((p) => {
                          const st = p.status || (p.isPublished ? "published" : "draft");
                          return (
                            <div
                              key={p._id}
                              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
                            >
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-bold uppercase text-cyan-300">
                                    {p.locale}
                                  </span>
                                  <span
                                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                      st === "published"
                                        ? "bg-emerald-500/15 text-emerald-300"
                                        : st === "scheduled"
                                          ? "bg-amber-500/15 text-amber-300"
                                          : "bg-slate-700 text-slate-300"
                                    }`}
                                  >
                                    {st}
                                  </span>
                                  <span className="text-[11px] text-slate-500">/{p.slug}</span>
                                </div>
                                <h4 className="mt-1 text-sm font-bold text-white">{p.title}</h4>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => openEditPost(p)}
                                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-200 hover:bg-slate-800"
                                >
                                  <Pencil className="h-3 w-3" /> Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void handleDeletePost(p._id)}
                                  className="inline-flex cursor-pointer items-center rounded-lg border border-rose-500/30 px-2.5 py-1.5 text-xs text-rose-300 hover:bg-rose-500/15"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: DOCS GUIDES */}
              {tab === "docs" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-400">
                      Publish setup tutorials &amp; help guides for `shikhaibd.com/docs`.
                    </p>
                    <button
                      type="button"
                      onClick={openNewDoc}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                    >
                      <Plus className="h-4 w-4" />
                      New Doc Guide
                    </button>
                  </div>

                  {showDocEditor ? (
                    <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-white">
                          {editingDocId ? "Edit Doc Guide" : "New Doc Guide"}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setShowDocEditor(false)}
                          className="cursor-pointer rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300"
                        >
                          Cancel
                        </button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <input
                          value={docTitle}
                          onChange={(e) => setDocTitle(e.target.value)}
                          placeholder="Guide Title"
                          className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                        />
                        <input
                          value={docSlug}
                          onChange={(e) => setDocSlug(e.target.value)}
                          placeholder="Slug (optional)"
                          className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                        />
                        <input
                          value={docCategory}
                          onChange={(e) => setDocCategory(e.target.value)}
                          placeholder="Category (e.g. Getting Started)"
                          className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <select
                            value={docLocale}
                            onChange={(e) => setDocLocale(e.target.value as "bn" | "en")}
                            className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                          >
                            <option value="bn">Bangla</option>
                            <option value="en">English</option>
                          </select>
                          <input
                            type="number"
                            value={docOrder}
                            onChange={(e) => setDocOrder(e.target.value)}
                            placeholder="Order"
                            className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                          />
                        </div>
                      </div>
                      <input
                        value={docSummary}
                        onChange={(e) => setDocSummary(e.target.value)}
                        placeholder="Short summary..."
                        className="h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                      />
                      <textarea
                        rows={8}
                        value={docContent}
                        onChange={(e) => setDocContent(e.target.value)}
                        placeholder="Write step-by-step documentation..."
                        className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 font-mono text-xs text-white"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
                        <input
                          type="datetime-local"
                          value={docScheduledAt}
                          onChange={(e) => setDocScheduledAt(e.target.value)}
                          className="h-9 rounded-lg border border-slate-700 bg-slate-950 px-2.5 text-xs text-white"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            disabled={savingDoc}
                            onClick={() => void handleSaveDoc("draft")}
                            className="cursor-pointer rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white"
                          >
                            Draft
                          </button>
                          <button
                            type="button"
                            disabled={savingDoc}
                            onClick={() => void handleSaveDoc("scheduled")}
                            className="cursor-pointer rounded-xl border border-amber-500/40 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold text-amber-300"
                          >
                            Schedule
                          </button>
                          <button
                            type="button"
                            disabled={savingDoc}
                            onClick={() => void handleSaveDoc("published")}
                            className="cursor-pointer rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950"
                          >
                            Publish
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {docs.length === 0 ? (
                        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-10 text-center text-sm text-slate-400">
                          No documentation guides yet.
                        </div>
                      ) : (
                        docs.map((d) => (
                          <div
                            key={d._id}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
                          >
                            <div>
                              <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                                {d.category} • {d.status}
                              </span>
                              <h4 className="mt-1 text-sm font-bold text-white">{d.title}</h4>
                              <p className="text-xs text-slate-400">/docs/{d.slug}</p>
                            </div>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => openEditDoc(d)}
                                className="cursor-pointer rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-200"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleDeleteDoc(d._id)}
                                className="cursor-pointer rounded-lg border border-rose-500/30 px-2.5 py-1.5 text-xs text-rose-300"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: NEWSLETTER */}
              {tab === "newsletter" && (
                <div className="grid gap-6 lg:grid-cols-5">
                  <form
                    onSubmit={handleSendNewsletter}
                    className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 lg:col-span-2"
                  >
                    <h3 className="text-base font-bold text-white">Send Newsletter via SMTP</h3>
                    <input
                      required
                      value={nlSubject}
                      onChange={(e) => setNlSubject(e.target.value)}
                      placeholder="Email Subject"
                      className="h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                    />
                    <textarea
                      required
                      rows={6}
                      value={nlMessage}
                      onChange={(e) => setNlMessage(e.target.value)}
                      placeholder="Write your update for subscribers..."
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-white"
                    />
                    <button
                      type="submit"
                      disabled={sendingNl}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
                    >
                      {sendingNl ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                      Broadcast to {subscribers.length} Subscribers
                    </button>
                  </form>

                  <div className="space-y-3 lg:col-span-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-white">Subscribers ({subscribers.length})</h3>
                      <button
                        type="button"
                        onClick={handleExportSubscribersCsv}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-800"
                      >
                        <Download className="h-3.5 w-3.5" /> Export CSV
                      </button>
                    </div>
                    {subscribers.length === 0 ? (
                      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 text-center text-xs text-slate-400">
                        No subscribers yet.
                      </div>
                    ) : (
                      subscribers.map((s) => (
                        <div
                          key={s._id}
                          className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3"
                        >
                          <div>
                            <p className="text-sm font-semibold text-white">{s.email}</p>
                            <p className="text-[11px] text-slate-400">
                              {s.locale.toUpperCase()} • {s.source} • {new Date(s.createdAt).toLocaleDateString("en-GB")}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={async () => {
                              await webAdminApi.delete(`/admin/newsletter/${s._id}`);
                              setSubscribers((prev) => prev.filter((x) => x._id !== s._id));
                              toast.success("Subscriber removed.");
                            }}
                            className="cursor-pointer rounded-lg border border-rose-500/30 p-1.5 text-rose-300 hover:bg-rose-500/15"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB 5: CONTACT & DEMO INBOX */}
              {tab === "contacts" && (
                <div className="space-y-3">
                  {leads.length === 0 ? (
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-10 text-center text-sm text-slate-400">
                      No contact inquiries or demo requests yet.
                    </div>
                  ) : (
                    leads.map((lead) => (
                      <div
                        key={lead._id}
                        className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-bold text-white">{lead.name}</span>
                              <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] uppercase text-cyan-300">
                                {lead.source}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400">
                              {lead.phone} {lead.email ? `• ${lead.email}` : ""}{" "}
                              {lead.institutionName ? `• ${lead.institutionName}` : ""}
                            </p>
                          </div>
                          <select
                            value={lead.status}
                            onChange={async (e) => {
                              const next = e.target.value as AdminLead["status"];
                              await webAdminApi.patch(`/admin/leads/${lead._id}/status`, { status: next });
                              setLeads((prev) =>
                                prev.map((x) => (x._id === lead._id ? { ...x, status: next } : x))
                              );
                              toast.success("Status updated.");
                            }}
                            className="h-8 rounded-lg border border-slate-700 bg-slate-950 px-2 text-xs text-white"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="demo_scheduled">Demo Scheduled</option>
                            <option value="converted">Converted</option>
                          </select>
                        </div>

                        {lead.message && (
                          <p className="rounded-xl bg-slate-950/70 p-3 text-xs text-slate-300">
                            {lead.message}
                          </p>
                        )}

                        {lead.email && (
                          <div>
                            {replyLeadId === lead._id ? (
                              <div className="space-y-2">
                                <textarea
                                  rows={3}
                                  value={replyText}
                                  onChange={(e) => setReplyText(e.target.value)}
                                  placeholder={`Write email reply to ${lead.email}...`}
                                  className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs text-white"
                                />
                                <div className="flex gap-2">
                                  <button
                                    type="button"
                                    disabled={sendingReply}
                                    onClick={() => void handleSendLeadReply(lead._id)}
                                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950"
                                  >
                                    {sendingReply ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                                    Send SMTP Reply
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setReplyLeadId(null)}
                                    className="cursor-pointer rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setReplyLeadId(lead._id);
                                  setReplyText("");
                                }}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20"
                              >
                                <Mail className="h-3.5 w-3.5" /> Reply via SMTP Email
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* TAB 6: SITE SETTINGS & SMTP */}
              {tab === "settings" && settings && (
                <form onSubmit={handleSaveSettings} className="max-w-3xl space-y-6">
                  <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                    <h3 className="text-base font-bold text-white">Website Identity &amp; SEO</h3>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        value={settings.siteName}
                        onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                        placeholder="Site Name"
                        className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                      />
                      <input
                        value={settings.gtmId || ""}
                        onChange={(e) => setSettings({ ...settings, gtmId: e.target.value })}
                        placeholder="GTM ID (e.g. GTM-XXXXXXX)"
                        className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                      />
                      <input
                        value={settings.supportEmail || ""}
                        onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                        placeholder="Support Email"
                        className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                      />
                      <input
                        value={settings.whatsappNumber || ""}
                        onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                        placeholder="WhatsApp Number"
                        className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                      />
                    </div>
                    <label className="flex items-center gap-2 text-xs text-slate-300">
                      <input
                        type="checkbox"
                        checked={settings.allowIndexing}
                        onChange={(e) => setSettings({ ...settings, allowIndexing: e.target.checked })}
                      />
                      Allow Search Engine Indexing (keep unchecked until public launch)
                    </label>
                  </div>

                  <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-white">Custom SMTP Email Server</h3>
                      <label className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                        <input
                          type="checkbox"
                          checked={settings.smtpEnabled}
                          onChange={(e) => setSettings({ ...settings, smtpEnabled: e.target.checked })}
                        />
                        Enable Custom SMTP
                      </label>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        value={settings.smtpHost || ""}
                        onChange={(e) => setSettings({ ...settings, smtpHost: e.target.value })}
                        placeholder="SMTP Host (e.g. smtp.gmail.com)"
                        className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                      />
                      <input
                        type="number"
                        value={settings.smtpPort || 587}
                        onChange={(e) => setSettings({ ...settings, smtpPort: Number(e.target.value) })}
                        placeholder="SMTP Port (587 or 465)"
                        className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                      />
                      <input
                        value={settings.smtpUser || ""}
                        onChange={(e) => setSettings({ ...settings, smtpUser: e.target.value })}
                        placeholder="SMTP Username / Email"
                        className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                      />
                      <input
                        type="password"
                        value={smtpPassInput}
                        onChange={(e) => setSmtpPassInput(e.target.value)}
                        placeholder="SMTP Password (leave blank to keep existing)"
                        className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                      />
                      <input
                        value={settings.smtpFromName || ""}
                        onChange={(e) => setSettings({ ...settings, smtpFromName: e.target.value })}
                        placeholder="From Name (ShikhaiBD)"
                        className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                      />
                      <input
                        value={settings.smtpFromEmail || ""}
                        onChange={(e) => setSettings({ ...settings, smtpFromEmail: e.target.value })}
                        placeholder="From Email (support@shikhaibd.com)"
                        className="h-10 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-white"
                      />
                    </div>
                    <button
                      type="button"
                      disabled={testingSmtp}
                      onClick={() => void handleTestSmtp()}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20"
                    >
                      {testingSmtp ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Mail className="h-3.5 w-3.5" />}
                      Send Test Email
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
                  >
                    {savingSettings ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    Save All Settings
                  </button>
                </form>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
