
"use client";

import { useEffect, useState } from "react";
import {
  LayoutDashboard, BrainCircuit, CheckSquare, BriefcaseBusiness,
  ShieldCheck, Activity, Plus, Search, Bell, Sparkles, Clock,
  FileText, CheckCircle2, AlertCircle, ArrowRight, Trash2,
  Menu, X, Loader2, CalendarDays, Target
} from "lucide-react";

type Task = {
  id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
  dueDate: string;
};

type Approval = {
  id: string;
  title: string;
  description: string;
  priority: string;
};

type Analysis = {
  document_type: string;
  summary: string;
  extracted_facts: {
    field: string;
    value: string;
    evidence: string;
    verified: boolean;
  }[];
  requirements: string[];
  uncertainties: string[];
  tasks: {
    title: string;
    description: string;
    priority: string;
    due_date: string | null;
  }[];
  verification_status: string;
  confidence: number;
};

const sampleNotice = `Web Development Internship Announcement

A college placement cell announces a Web Development Internship.
Eligibility: Students with basic HTML, CSS and JavaScript knowledge.
Duration: 8 weeks.
Application deadline: 15 December 2026.
Required documents: Resume, GitHub profile and short introduction.
Applications must be submitted through the placement cell.`;

const initialTasks: Task[] = [
  {
    id: "1",
    title: "Update GitHub profile",
    description: "Prepare your projects for internship applications.",
    priority: "High",
    status: "Pending",
    dueDate: "2026-12-10",
  },
  {
    id: "2",
    title: "Prepare semester study plan",
    description: "Organize upcoming academic priorities.",
    priority: "Medium",
    status: "In Progress",
    dueDate: "2026-12-12",
  },
];

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "workspace", label: "AI Workspace", icon: BrainCircuit },
  { id: "tasks", label: "My Tasks", icon: CheckSquare },
  { id: "opportunities", label: "Opportunities", icon: BriefcaseBusiness },
  { id: "approvals", label: "Approval Center", icon: ShieldCheck },
  { id: "activity", label: "Activity History", icon: Activity },
];

export default function Home() {
  const [active, setActive] = useState("overview");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [approvals, setApprovals] = useState<Approval[]>([]);
  const [activities, setActivities] = useState<string[]>([]);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState("Not analyzed");

  useEffect(() => {
    const savedTasks = localStorage.getItem("cc_tasks");
    const savedApprovals = localStorage.getItem("cc_approvals");
    const savedActivities = localStorage.getItem("cc_activities");

    setTasks(savedTasks ? JSON.parse(savedTasks) : initialTasks);
    setApprovals(savedApprovals ? JSON.parse(savedApprovals) : []);
    setActivities(savedActivities ? JSON.parse(savedActivities) : []);
  }, []);

  useEffect(() => {
    localStorage.setItem("cc_tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("cc_approvals", JSON.stringify(approvals));
  }, [approvals]);

  useEffect(() => {
    localStorage.setItem("cc_activities", JSON.stringify(activities));
  }, [activities]);

  function logActivity(message: string) {
    setActivities((previous) => [
      `${new Date().toLocaleString()} — ${message}`,
      ...previous,
    ]);
  }

  async function analyzeDocument() {
    if (!input.trim()) {
      setError("Please paste a notice or announcement first.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI analysis failed.");
      }

      setAnalysis(data.analysis);
      setMode("Live Gemini AI");
      logActivity("Document analyzed using Gemini AI");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not analyze the document."
      );
    } finally {
      setLoading(false);
    }
  }

  function runDemo() {
    setInput(sampleNotice);

    setAnalysis({
      document_type: "Internship Announcement",
      summary:
        "An eight-week Web Development Internship for students with basic frontend skills.",
      extracted_facts: [
        {
          field: "Eligibility",
          value: "Basic HTML, CSS and JavaScript",
          evidence: "Eligibility: Students with basic HTML, CSS and JavaScript knowledge.",
          verified: true,
        },
        {
          field: "Duration",
          value: "8 weeks",
          evidence: "Duration: 8 weeks.",
          verified: true,
        },
        {
          field: "Application deadline",
          value: "15 December 2026",
          evidence: "Application deadline: 15 December 2026.",
          verified: true,
        },
      ],
      requirements: [
        "Resume",
        "GitHub profile",
        "Short introduction",
      ],
      uncertainties: [
        "The exact application submission link is not provided.",
      ],
      tasks: [
        {
          title: "Prepare an updated resume",
          description: "Create an internship-ready resume.",
          priority: "High",
          due_date: null,
        },
        {
          title: "Review GitHub profile",
          description: "Check that projects and repositories are presentable.",
          priority: "High",
          due_date: null,
        },
        {
          title: "Prepare a short introduction",
          description: "Write a concise professional introduction.",
          priority: "Medium",
          due_date: null,
        },
      ],
      verification_status: "Source checked — demo mode",
      confidence: 1,
    });

    setMode("Sample demonstration");
    setError("");
    logActivity("Sample internship document analyzed in demo mode");
  }

  function sendToApproval() {
    if (!analysis) return;

    const newApprovals = analysis.tasks.map((task, index) => ({
      id: `${Date.now()}-${index}`,
      title: task.title,
      description: task.description,
      priority: task.priority,
    }));

    setApprovals((previous) => [...newApprovals, ...previous]);
    logActivity(`${newApprovals.length} proposed tasks sent for approval`);
    setAnalysis(null);
    setActive("approvals");
  }

  function approveTask(approval: Approval) {
    setTasks((previous) => [
      {
        id: approval.id,
        title: approval.title,
        description: approval.description,
        priority: approval.priority,
        status: "Pending",
        dueDate: "",
      },
      ...previous,
    ]);

    setApprovals((previous) =>
      previous.filter((item) => item.id !== approval.id)
    );

    logActivity(`Approved task: ${approval.title}`);
  }

  function rejectTask(approval: Approval) {
    setApprovals((previous) =>
      previous.filter((item) => item.id !== approval.id)
    );
    logActivity(`Rejected proposal: ${approval.title}`);
  }

  function toggleTask(task: Task) {
    setTasks((previous) =>
      previous.map((item) =>
        item.id === task.id
          ? {
              ...item,
              status:
                item.status === "Completed" ? "Pending" : "Completed",
            }
          : item
      )
    );
    logActivity(`Updated task: ${task.title}`);
  }

  function deleteTask(id: string) {
    setTasks((previous) => previous.filter((task) => task.id !== id));
    logActivity("Deleted a task");
  }

  const completed = tasks.filter((task) => task.status === "Completed").length;
  const pending = tasks.filter((task) => task.status !== "Completed").length;

  const title =
    navItems.find((item) => item.id === active)?.label || "Overview";

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-slate-800">
      <div className="flex min-h-screen">
        {mobileMenu && (
          <button
            className="fixed inset-0 z-30 bg-black/30 lg:hidden"
            onClick={() => setMobileMenu(false)}
            aria-label="Close menu"
          />
        )}

        <aside
          className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:static lg:translate-x-0 ${
            mobileMenu ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-20 items-center gap-3 border-b px-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <BrainCircuit size={23} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">
                CampusChief
              </h1>
              <p className="text-xs text-slate-400">AI Student Assistant</p>
            </div>
            <button
              className="ml-auto lg:hidden"
              onClick={() => setMobileMenu(false)}
              aria-label="Close navigation"
            >
              <X size={20} />
            </button>
          </div>

          <div className="px-4 py-6">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Workspace
            </p>
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActive(item.id);
                      setMobileMenu(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                      active === item.id
                        ? "bg-emerald-50 text-emerald-700"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <Icon size={19} />
                    {item.label}
                    {item.id === "approvals" && approvals.length > 0 && (
                      <span className="ml-auto rounded-full bg-emerald-600 px-2 py-0.5 text-xs text-white">
                        {approvals.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto border-t p-5">
            <div className="rounded-xl bg-emerald-50 p-4">
              <Sparkles size={20} className="mb-2 text-emerald-700" />
              <p className="text-sm font-semibold text-emerald-900">
                Your chief of staff
              </p>
              <p className="mt-1 text-xs leading-5 text-emerald-700">
                Organize your college life with intelligent assistance.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 font-semibold">
                M
              </div>
              <div>
                <p className="text-sm font-semibold">Student Workspace</p>
                <p className="text-xs text-slate-400">Personal account</p>
              </div>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur md:px-8">
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden"
                onClick={() => setMobileMenu(true)}
                aria-label="Open navigation"
              >
                <Menu size={22} />
              </button>
              <div>
                <h2 className="text-lg font-bold">{title}</h2>
                <p className="hidden text-xs text-slate-400 sm:block">
                  Your personal student productivity workspace
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 sm:inline-flex">
                <span className="mr-2 h-2 w-2 rounded-full bg-emerald-500" />
                Workspace active
              </span>
              <button
                className="rounded-xl border p-2.5 text-slate-500 hover:bg-slate-50"
                aria-label="Notifications"
                onClick={() => setActive("approvals")}
              >
                <Bell size={19} />
              </button>
            </div>
          </header>

          <div className="mx-auto max-w-7xl p-5 md:p-8">
            {active === "overview" && (
              <section className="space-y-7">
                <div>
                  <p className="text-sm text-slate-500">
                    Sunday, December 6, 2026
                  </p>
                  <h1 className="mt-2 text-3xl font-bold tracking-tight">
                    Your college life, under control.
                  </h1>
                  <p className="mt-2 text-slate-500">
                    Your AI chief of staff is ready to help you stay organized.
                  </p>
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-700 p-7 text-white md:p-9">
                  <div className="max-w-xl">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs">
                      <Sparkles size={14} /> AI-powered student workspace
                    </div>
                    <h2 className="text-2xl font-bold md:text-3xl">
                      Turn information into action.
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-emerald-50">
                      Analyze college notices, identify deadlines and let your
                      AI assistant prepare an actionable plan.
                    </p>
                    <button
                      onClick={() => setActive("workspace")}
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-emerald-900 hover:bg-emerald-50"
                    >
                      Open AI Workspace <ArrowRight size={17} />
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { label: "Total tasks", value: tasks.length, icon: CheckSquare },
                    { label: "Pending tasks", value: pending, icon: Clock },
                    { label: "Completed", value: completed, icon: CheckCircle2 },
                    { label: "Awaiting approval", value: approvals.length, icon: ShieldCheck },
                  ].map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-slate-500">{stat.label}</p>
                          <Icon size={20} className="text-emerald-600" />
                        </div>
                        <p className="mt-4 text-3xl font-bold">{stat.value}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                  <div className="rounded-2xl border bg-white p-6 lg:col-span-2">
                    <div className="mb-5 flex items-center justify-between">
                      <h3 className="font-bold">Your priorities</h3>
                      <button onClick={() => setActive("tasks")} className="text-sm font-semibold text-emerald-700">
                        View all
                      </button>
                    </div>
                    <div className="space-y-3">
                      {tasks.slice(0, 4).map((task) => (
                        <div key={task.id} className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                          <button onClick={() => toggleTask(task)} aria-label="Toggle task">
                            <CheckCircle2 className={task.status === "Completed" ? "text-emerald-600" : "text-slate-300"} />
                          </button>
                          <div className="min-w-0 flex-1">
                            <p className={`text-sm font-semibold ${task.status === "Completed" ? "line-through text-slate-400" : ""}`}>
                              {task.title}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">{task.status}</p>
                          </div>
                          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs text-amber-700">
                            {task.priority}
                          </span>
                        </div>
                      ))}
                      {tasks.length === 0 && <p className="text-sm text-slate-400">No tasks yet. Analyze a document to get started.</p>}
                    </div>
                  </div>

                  <div className="rounded-2xl border bg-white p-6">
                    <h3 className="mb-5 font-bold">Agent activity</h3>
                    {activities.slice(0, 5).map((item, index) => (
                      <div key={index} className="mb-4 flex gap-3">
                        <Activity size={17} className="mt-0.5 text-emerald-600" />
                        <p className="text-xs leading-5 text-slate-500">{item}</p>
                      </div>
                    ))}
                    {activities.length === 0 && <p className="text-sm text-slate-400">Your agent activity will appear here.</p>}
                  </div>
                </div>
              </section>
            )}

            {active === "workspace" && (
              <section className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold">AI Workspace</h1>
                  <p className="mt-2 text-sm text-slate-500">
                    Transform unstructured information into verified action plans.
                  </p>
                </div>

                <div className="rounded-2xl border bg-white p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <FileText className="text-emerald-600" />
                    <h3 className="font-bold">Document intelligence</h3>
                  </div>
                  <textarea
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder="Paste your college notice, internship announcement, scholarship details or email here..."
                    className="min-h-48 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  />
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button onClick={runDemo} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50">
                      Load sample announcement
                    </button>
                    <button
                      onClick={analyzeDocument}
                      disabled={loading}
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
                    >
                      {loading ? <Loader2 className="animate-spin" size={17} /> : <Sparkles size={17} />}
                      {loading ? "Analyzing..." : "Analyze with AI"}
                    </button>
                  </div>
                  {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
                  {mode !== "Not analyzed" && (
                    <p className="mt-3 text-xs text-slate-500">Result mode: {mode}</p>
                  )}
                </div>

                {loading && (
                  <div className="rounded-2xl border bg-white p-6">
                    <p className="mb-4 font-semibold">Agent pipeline running...</p>
                    {["Intake Agent", "Analysis Agent", "Planning Agent", "Verification Agent"].map((stage, index) => (
                      <div key={stage} className="mb-3 flex items-center gap-3 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
                        <Loader2 size={17} className="animate-spin" />
                        Stage {index + 1}: {stage}
                      </div>
                    ))}
                  </div>
                )}

                {analysis && (
                  <div className="space-y-5">
                    <div className="rounded-2xl border bg-white p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Analysis result</span>
                          <h3 className="mt-2 text-xl font-bold">{analysis.document_type}</h3>
                        </div>
                        <span className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                          {analysis.verification_status}
                        </span>
                      </div>
                      <p className="mt-4 text-sm leading-6 text-slate-600">{analysis.summary}</p>
                    </div>

                    <div className="rounded-2xl border bg-white p-6">
                      <h3 className="mb-4 font-bold">Extracted facts and evidence</h3>
                      {analysis.extracted_facts.map((fact, index) => (
                        <div key={index} className="mb-4 rounded-xl bg-slate-50 p-4">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold">{fact.field}</p>
                            {fact.verified ? <CheckCircle2 size={17} className="text-emerald-600" /> : <AlertCircle size={17} className="text-amber-600" />}
                          </div>
                          <p className="mt-1 text-sm text-emerald-800">{fact.value}</p>
                          <p className="mt-2 text-xs text-slate-500">Evidence: {fact.evidence}</p>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-2xl border bg-white p-6">
                      <h3 className="mb-4 font-bold">Proposed action plan</h3>
                      {analysis.tasks.map((task, index) => (
                        <div key={index} className="mb-3 rounded-xl border p-4">
                          <p className="font-semibold">{task.title}</p>
                          <p className="mt-1 text-sm text-slate-500">{task.description}</p>
                          <span className="mt-2 inline-block rounded-full bg-amber-50 px-2.5 py-1 text-xs text-amber-700">{task.priority}</span>
                        </div>
                      ))}
                      <button onClick={sendToApproval} className="mt-3 w-full rounded-xl bg-emerald-700 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
                        Send tasks to Approval Center
                      </button>
                    </div>

                    {analysis.uncertainties.length > 0 && (
                      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                        <h3 className="font-bold text-amber-900">Uncertainties to review</h3>
                        {analysis.uncertainties.map((item, index) => (
                          <p key={index} className="mt-2 text-sm text-amber-800">{item}</p>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </section>
            )}

            {active === "tasks" && (
              <section className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h1 className="text-2xl font-bold">My Tasks</h1>
                    <p className="mt-2 text-sm text-slate-500">Manage your daily priorities.</p>
                  </div>
                  <button onClick={() => {
                    const title = window.prompt("Enter task title:");
                    if (title?.trim()) {
                      setTasks((previous) => [{
                        id: crypto.randomUUID(),
                        title,
                        description: "Manually created task",
                        priority: "Medium",
                        status: "Pending",
                        dueDate: "",
                      }, ...previous]);
                      logActivity(`Created task: ${title}`);
                    }
                  }} className="flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white">
                    <Plus size={17} /> Add Task
                  </button>
                </div>
                <div className="rounded-2xl border bg-white p-5">
                  {tasks.map((task) => (
                    <div key={task.id} className="flex flex-wrap items-center gap-3 border-b py-4 last:border-0">
                      <button onClick={() => toggleTask(task)}>
                        <CheckCircle2 className={task.status === "Completed" ? "text-emerald-600" : "text-slate-300"} />
                      </button>
                      <div className="min-w-0 flex-1">
                        <p className={`font-semibold ${task.status === "Completed" ? "text-slate-400 line-through" : ""}`}>{task.title}</p>
                        <p className="mt-1 text-xs text-slate-500">{task.description}</p>
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs">{task.priority}</span>
                      <span className="text-xs text-slate-500">{task.status}</span>
                      <button onClick={() => deleteTask(task.id)} className="p-2 text-red-400 hover:text-red-600" aria-label="Delete task">
                        <Trash2 size={17} />
                      </button>
                    </div>
                  ))}
                  {tasks.length === 0 && <p className="py-10 text-center text-sm text-slate-400">No tasks available.</p>}
                </div>
              </section>
            )}

            {active === "approvals" && (
              <section className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold">Approval Center</h1>
                  <p className="mt-2 text-sm text-slate-500">Review agent recommendations before adding them to your tasks.</p>
                </div>
                <div className="rounded-2xl border bg-white p-5">
                  {approvals.map((item) => (
                    <div key={item.id} className="mb-4 rounded-xl border p-5 last:mb-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase text-emerald-700">Proposed action</span>
                        <ShieldCheck className="text-emerald-600" size={20} />
                      </div>
                      <h3 className="mt-3 font-bold">{item.title}</h3>
                      <p className="mt-2 text-sm text-slate-500">{item.description}</p>
                      <p className="mt-2 text-xs text-slate-400">Priority: {item.priority}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        <button onClick={() => approveTask(item)} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white">Approve</button>
                        <button onClick={() => rejectTask(item)} className="rounded-lg border px-4 py-2 text-sm font-semibold">Reject</button>
                      </div>
                    </div>
                  ))}
                  {approvals.length === 0 && (
                    <div className="py-14 text-center">
                      <ShieldCheck size={38} className="mx-auto text-emerald-600" />
                      <h3 className="mt-3 font-bold">All caught up!</h3>
                      <p className="mt-2 text-sm text-slate-400">No actions are waiting for your approval.</p>
                    </div>
                  )}
                </div>
              </section>
            )}

            {active === "opportunities" && (
              <section className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold">Opportunities</h1>
                  <p className="mt-2 text-sm text-slate-500">Keep track of internships, scholarships and competitions.</p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {[
                    { name: "Web Development Internship", category: "Internship", deadline: "15 December 2026", skills: "HTML, CSS, JavaScript" },
                    { name: "Merit Scholarship", category: "Scholarship", deadline: "20 December 2026", skills: "Academic eligibility to be confirmed" },
                  ].map((item) => (
                    <div key={item.name} className="rounded-2xl border bg-white p-6">
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">{item.category}</span>
                      <h3 className="mt-4 text-lg font-bold">{item.name}</h3>
                      <p className="mt-2 text-sm text-slate-500">Requirements: {item.skills}</p>
                      <p className="mt-4 flex items-center gap-2 text-sm text-slate-600"><CalendarDays size={16} /> {item.deadline}</p>
                      <p className="mt-3 text-xs text-amber-700">Sample demonstration opportunity — not a live listing.</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {active === "activity" && (
              <section className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold">Activity History</h1>
                  <p className="mt-2 text-sm text-slate-500">A transparent record of your workspace actions.</p>
                </div>
                <div className="rounded-2xl border bg-white p-6">
                  {activities.map((item, index) => (
                    <div key={index} className="flex gap-3 border-b py-4 last:border-0">
                      <Activity className="mt-1 text-emerald-600" size={18} />
                      <p className="text-sm text-slate-600">{item}</p>
                    </div>
                  ))}
                  {activities.length === 0 && <p className="py-12 text-center text-sm text-slate-400">No activity recorded yet.</p>}
                </div>
              </section>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}