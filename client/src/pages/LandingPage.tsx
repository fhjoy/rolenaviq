import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Code2,
  Columns3,
  Database,
  KeyRound,
  Mail,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";

import { Brand } from "@/components/brand/Brand";
import { LegalLinks } from "@/components/common/LegalLinks";
import { Button } from "@/components/ui/button";
import { DEMO_EMAIL, DEMO_PASSWORD } from "@/config/demo";
import { warmUpApi } from "@/services/api";

const guidedTourLogin = "/login?demo=1&returnTo=%2Fdashboard%3Ftour%3D1";
const guidedTourSteps = [
  { number: "01", title: "See your dashboard", detail: "Get your bearings in a demo workspace with sample applications." },
  { number: "02", title: "Open an application", detail: "See the role, interview date and job description together." },
  { number: "03", title: "Prepare for the interview", detail: "Tick a task and save your plan in Interview Prep." },
];

const workflowStages = [
  { label: "Saved", detail: "Capture the opportunity" },
  { label: "Applied", detail: "Know what went out" },
  { label: "Screening", detail: "Track first contact" },
  { label: "Interview", detail: "Prepare for the conversation" },
  { label: "Technical", detail: "Keep the next step visible" },
  { label: "Offer", detail: "See the destination" },
];

const engineeringHighlights = [
  "React 19 + TypeScript",
  "Vite + Tailwind CSS",
  "TanStack Query",
  "Angular interview prep",
  "Route-based micro-frontends",
  "Node + Express REST API",
  "MongoDB + Mongoose",
  "HttpOnly JWT authentication",
  "Per-user authorization",
  "Vitest + Cypress tests",
  "Docker Compose",
  "GitHub Actions CI",
  "Separate Vercel frontend builds",
];

const engineeringRoadmap = [
  "Python + FastAPI job analysis",
  "AI-assisted matching",
];

function RouteBadge({
  label,
  tone = "brand",
}: {
  label: string;
  tone?: "brand" | "sky" | "amber" | "emerald";
}) {
  const toneClasses = {
    brand: "border-brand/20 bg-brand/10 text-brand",
    sky: "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300",
    amber:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300",
    emerald:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300",
  };

  return (
    <span
      className={[
        "inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold",
        toneClasses[tone],
      ].join(" ")}
    >
      {label}
    </span>
  );
}

function FlowConnector({ reverse = false }: { reverse?: boolean }) {
  return (
    <div
      className={[
        "landing-flow-connector",
        reverse ? "landing-flow-connector-reverse" : "",
      ].join(" ")}
      aria-hidden="true"
    >
      <span className="landing-flow-dot" />
      <ArrowRight className="landing-flow-arrow h-4 w-4" />
    </div>
  );
}

function CareerRouteMark() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-7 w-7"
      role="img"
      aria-label="RoleNaviq"
    >
      <path
        className="fill-brand"
        d="M33 5 43 20 35.8 16.6 31 24.5 31.2 12.4Z"
      />
      <path
        className="fill-foreground"
        fillRule="evenodd"
        d="M9 15h18.5c7.7 0 12.5 4.3 12.5 10.5 0 4.4-2.4 7.8-6.6 9.4L41 49H31.6l-6.9-12.5H18V49H9V15Zm9 7.2v7.2h8.4c3.1 0 4.8-1.2 4.8-3.6 0-2.4-1.7-3.6-4.8-3.6H18Z"
      />
      <path
        className="fill-brand"
        d="M34 21h8l9 13.2V21h8v28h-8L42 35.8V49h-8V21Z"
      />
      <path className="fill-foreground" d="M27 50.5 33 59l6-8.5-6 2.6Z" />
    </svg>
  );
}

function HeroNavigationPreview() {
  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-brand/10 blur-3xl" />

      <div className="relative min-h-[390px] overflow-hidden rounded-[2rem] border bg-card/90 p-5 shadow-2xl shadow-foreground/8 backdrop-blur sm:min-h-[440px] sm:p-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "34px 34px",
          }}
        />

        <div className="relative z-10 grid grid-cols-[auto_1fr_auto] items-center gap-3 sm:gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border bg-background/90 shadow-sm">
            <CareerRouteMark />
          </div>

          <div className="min-w-0 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
              Career route
            </p>
            <p className="mt-1 hidden text-sm text-muted-foreground sm:block">
              One workspace. Every next step.
            </p>
          </div>

          <div className="rounded-xl border border-brand/25 bg-background/95 px-3 py-2 text-right shadow-md shadow-brand/10">
            <p className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground sm:text-[10px]">
              Destination
            </p>
            <p className="mt-0.5 text-xs font-bold text-brand">Offer</p>
          </div>
        </div>

        <svg
          className="pointer-events-none absolute inset-x-5 bottom-7 z-0 h-[330px] w-[calc(100%-2.5rem)] text-brand sm:inset-x-8 sm:bottom-8 sm:h-[390px] sm:w-[calc(100%-4rem)]"
          viewBox="0 0 620 390"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M28 340 C118 342 125 238 213 240 C302 242 300 148 392 150 C481 152 512 42 590 30"
            className="landing-route-line"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="28" cy="340" r="6" fill="currentColor" />
          <circle
            className="landing-route-moving-marker"
            cx="0"
            cy="0"
            r="7"
            fill="currentColor"
          >
            <animateMotion
              dur="9s"
              repeatCount="indefinite"
              calcMode="paced"
              path="M28 340 C118 342 125 238 213 240 C302 242 300 148 392 150 C481 152 512 42 590 30"
            />
          </circle>
          <circle cx="590" cy="30" r="9" fill="currentColor" />
          <circle
            cx="590"
            cy="30"
            r="18"
            stroke="currentColor"
            strokeOpacity=".2"
            strokeWidth="8"
          />
        </svg>

        <div className="absolute bottom-8 left-[5%] z-10 w-[148px] rounded-2xl border bg-background/95 p-3 shadow-lg sm:bottom-9 sm:left-[6%] sm:w-[172px]">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
              <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold">
                Frontend Engineer
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                Northstar Labs
              </p>
            </div>
          </div>
          <div className="mt-3">
            <RouteBadge label="Saved" />
          </div>
        </div>

        <div className="absolute left-[34%] top-[49%] z-10 w-[154px] rounded-2xl border bg-background/95 p-3 shadow-xl sm:left-[35%] sm:top-[48%] sm:w-[180px]">
          <div>
            <p className="text-xs font-semibold">React Developer</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              Orbit Systems
            </p>
          </div>
          <div className="mt-3">
            <RouteBadge label="Applied" tone="sky" />
          </div>

          <div className="absolute left-[76%] top-[-4%] hidden w-[190px] items-center gap-2 rounded-xl border border-brand/20 bg-background/95 px-2.5 py-2 shadow-lg backdrop-blur sm:flex">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[9px] leading-none text-muted-foreground">
                Latest update
              </p>
              <p className="mt-1 truncate text-[11px] font-semibold">
                Moved to Interview
              </p>
            </div>
            <span
              className="absolute -bottom-1 left-5 h-2 w-2 rotate-45 border-b border-r border-brand/20 bg-background"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="absolute right-[4%] top-[24%] z-10 w-[158px] rounded-2xl border border-brand/25 bg-background/95 p-3 shadow-xl shadow-brand/10 sm:right-[5%] sm:top-[22%] sm:w-[190px]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold">
                  Product Engineer
                </p>
                <p className="truncate text-[11px] text-muted-foreground">
                  Friday · 10:30
                </p>
              </div>
            </div>
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-amber-600"
              aria-hidden="true"
            />
          </div>
          <div className="mt-3">
            <RouteBadge label="Interview" tone="amber" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ChaosToClarity() {
  return (
    <section className="landing-soft-section border-y">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold text-brand">
            From chaos to clarity
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Your job search should not live across six different places.
          </h2>
          <p className="mt-4 text-muted-foreground">
            RoleNaviq turns scattered emails, notes, spreadsheets and interview
            reminders into one calm operating view.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <div className="relative overflow-hidden rounded-3xl border bg-card p-6">
            <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-rose-300/10 blur-2xl" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Before
            </p>
            <h3 className="mt-2 text-xl font-semibold">
              Everything everywhere.
            </h3>

            <div className="mt-7 space-y-3">
              <div className="rotate-[-1.5deg] rounded-2xl border bg-background p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-sky-600" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold">
                      Interview invitation
                    </p>
                    <p className="text-xs text-muted-foreground">
                      buried in your inbox
                    </p>
                  </div>
                </div>
              </div>

              <div className="ml-5 rotate-[1deg] rounded-2xl border bg-background p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <BarChart3
                    className="h-5 w-5 text-emerald-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold">
                      applications-final-v4.xlsx
                    </p>
                    <p className="text-xs text-muted-foreground">
                      maybe the latest version
                    </p>
                  </div>
                </div>
              </div>

              <div className="mr-7 rotate-[-0.5deg] rounded-2xl border bg-background p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <CalendarDays
                    className="h-5 w-5 text-amber-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold">Friday 10:30?</p>
                    <p className="text-xs text-muted-foreground">
                      reminder without context
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center py-1 lg:py-0">
            <FlowConnector />
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-brand/20 bg-card p-6 shadow-lg shadow-brand/5">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/10 blur-3xl" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              With RoleNaviq
            </p>
            <h3 className="mt-2 text-xl font-semibold">
              One route. Clear next steps.
            </h3>

            <div className="mt-7 grid grid-cols-3 gap-2">
              {["Applied", "Interview", "Offer"].map((stage, index) => (
                <div
                  key={stage}
                  className="rounded-2xl border bg-background p-3"
                >
                  <p className="text-[11px] text-muted-foreground">{stage}</p>
                  <p className="mt-2 text-2xl font-bold">{[9, 5, 2][index]}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2.5 rounded-2xl border bg-background p-4">
              {[
                ["Frontend Engineer", "Interview · Friday"],
                ["React Developer", "Applied · 2 days ago"],
                ["Full Stack Engineer", "Screening · Today"],
              ].map(([role, meta]) => (
                <div
                  key={role}
                  className="flex items-center justify-between gap-3 rounded-xl bg-muted/45 px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{role}</p>
                    <p className="text-xs text-muted-foreground">{meta}</p>
                  </div>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkflowJourney() {
  return (
    <section
      id="workflow"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="max-w-3xl">
        <p className="text-sm font-semibold text-brand">
          Your job-search route
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Every opportunity has a next step. RoleNaviq keeps the route visible.
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Move forward without wondering which company replied, which interview
          comes next, or where an application currently stands.
        </p>
      </div>

      <div className="relative mt-12">
        <div className="absolute left-5 top-5 hidden h-px w-[calc(100%-2.5rem)] bg-border md:block" />
        <div className="landing-progress-track absolute left-5 top-5 hidden w-[calc(100%-2.5rem)] md:block">
          <span className="landing-progress-dot" />
        </div>

        <div className="grid gap-4 md:grid-cols-6">
          {workflowStages.map((stage, index) => (
            <article
              key={stage.label}
              className="group relative rounded-2xl border bg-card p-4 transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-brand/25 bg-background text-sm font-bold text-brand shadow-sm">
                {index + 1}
              </div>
              <p className="mt-4 font-semibold">{stage.label}</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {stage.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BoardPreview() {
  const columns = [
    {
      title: "Applied",
      cards: ["Frontend Engineer", "React Developer"],
      accent: "bg-sky-500",
    },
    {
      title: "Interview",
      cards: ["Product Engineer"],
      accent: "bg-amber-500",
    },
    {
      title: "Offer",
      cards: ["Full Stack Engineer"],
      accent: "bg-emerald-500",
    },
  ];

  return (
    <div className="rounded-3xl border bg-muted/30 p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold">Application board</p>
          <p className="text-xs text-muted-foreground">
            Drag. Drop. Keep moving.
          </p>
        </div>
        <Columns3 className="h-5 w-5 text-brand" aria-hidden="true" />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {columns.map((column) => (
          <div key={column.title} className="rounded-2xl border bg-card p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={[
                    "h-2 w-2 rounded-full",
                    column.accent,
                    column.title === "Applied"
                      ? "landing-board-status-applied"
                      : column.title === "Interview"
                        ? "landing-board-status-interview"
                        : column.title === "Offer"
                          ? "landing-board-offer-celebrate"
                          : "",
                  ].join(" ")}
                />
                <span className="text-xs font-semibold">{column.title}</span>
              </div>
              <span className="text-[11px] text-muted-foreground">
                {column.cards.length}
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {column.cards.map((card) => (
                <div
                  key={card}
                  className="rounded-xl border bg-background p-3 shadow-sm"
                >
                  <p className="text-xs font-semibold">{card}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Remote · Full-time
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CalendarPreview() {
  const today = new Date();
  const currentMonthEnd = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0,
  ).getDate();

  const useNextMonth = today.getDate() > currentMonthEnd - 6;
  const previewMonth = new Date(today);

  if (useNextMonth) {
    previewMonth.setMonth(previewMonth.getMonth() + 1, 1);
  }

  const firstInterview = new Date(previewMonth);
  const secondInterview = new Date(previewMonth);

  if (useNextMonth) {
    firstInterview.setDate(3);
    secondInterview.setDate(6);
  } else {
    firstInterview.setDate(today.getDate() + 2);
    secondInterview.setDate(today.getDate() + 5);
  }

  firstInterview.setHours(10, 30, 0, 0);
  secondInterview.setHours(14, 0, 0, 0);

  const daysInPreviewMonth = new Date(
    previewMonth.getFullYear(),
    previewMonth.getMonth() + 1,
    0,
  ).getDate();

  const monthLabel = new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
  }).format(previewMonth);

  const dateFormatter = new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
  });

  const firstInterviewLabel = dateFormatter.format(firstInterview) + " · 10:30";
  const secondInterviewLabel =
    dateFormatter.format(secondInterview) + " · 14:00";

  return (
    <div className="rounded-3xl border bg-muted/30 p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold">Interview calendar</p>
          <p className="text-xs text-muted-foreground">{monthLabel}</p>
        </div>
        <CalendarDays className="h-5 w-5 text-brand" aria-hidden="true" />
      </div>

      <div className="mt-5 grid grid-cols-7 gap-1.5 text-center text-[11px]">
        {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
          <span key={day + index} className="py-1 text-muted-foreground">
            {day}
          </span>
        ))}

        {Array.from({ length: daysInPreviewMonth }).map((_, index) => {
          const day = index + 1;
          const isFirstInterview = day === firstInterview.getDate();
          const isSecondInterview = day === secondInterview.getDate();
          const dayColumn = index % 7;
          const popoverOpensLeft = dayColumn >= 4;

          return (
            <div
              key={day}
              className={[
                "relative flex aspect-square items-center justify-center rounded-lg border text-xs",
                isFirstInterview
                  ? "landing-calendar-date landing-calendar-date-first z-40 border-brand bg-brand text-brand-foreground"
                  : isSecondInterview
                    ? "landing-calendar-date landing-calendar-date-second z-40 border-brand bg-brand text-brand-foreground"
                    : "bg-card",
              ].join(" ")}
            >
              {day}

              {isFirstInterview && (
                <div
                  className={[
                    "landing-calendar-popover landing-calendar-popover-first absolute top-0 z-50 w-44 rounded-xl border bg-popover p-2.5 text-left text-popover-foreground shadow-xl",
                    popoverOpensLeft
                      ? "right-[calc(100%+0.4rem)] origin-right"
                      : "left-[calc(100%+0.4rem)] origin-left",
                  ].join(" ")}
                >
                  <p className="text-[11px] font-semibold">
                    Frontend Developer interview
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">
                    {firstInterviewLabel}
                  </p>
                </div>
              )}

              {isSecondInterview && (
                <div
                  className={[
                    "landing-calendar-popover landing-calendar-popover-second absolute top-0 z-50 w-44 rounded-xl border bg-popover p-2.5 text-left text-popover-foreground shadow-xl",
                    popoverOpensLeft
                      ? "right-[calc(100%+0.4rem)] origin-right"
                      : "left-[calc(100%+0.4rem)] origin-left",
                  ].join(" ")}
                >
                  <p className="text-[11px] font-semibold">
                    Full Stack Developer interview
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">
                    {secondInterviewLabel}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AnalyticsPreview() {
  return (
    <div className="rounded-3xl border bg-muted/30 p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold">Progress overview</p>
          <p className="text-xs text-muted-foreground">
            Your search at a glance
          </p>
        </div>
        <BarChart3 className="h-5 w-5 text-brand" aria-hidden="true" />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {[
          ["24", "Applications"],
          ["5", "Interviews"],
          ["38%", "Response"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-2xl border bg-card p-3">
            <p className="text-xl font-bold">{value}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border bg-card p-4">
        <div className="flex h-28 items-end gap-2">
          {[32, 46, 39, 68, 55, 86, 73].map((height, index) => (
            <div key={index} className="flex h-full flex-1 items-end">
              <div
                className={[
                  "landing-analytics-bar w-full rounded-t-md",
                  index === 5 ? "bg-brand" : "bg-brand/25",
                ].join(" ")}
                style={{
                  height: String(height) + "%",
                  animationDelay: String(index * 120) + "ms",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductShowcase() {
  const showcases = [
    {
      eyebrow: "Board",
      title: "See momentum, not another spreadsheet.",
      description:
        "The visual board turns application status into something you can understand in seconds. Move opportunities forward while keeping the whole pipeline in view.",
      preview: <BoardPreview />,
    },
    {
      eyebrow: "Calendar",
      title: "Know what needs your attention next.",
      description:
        "Interview dates live beside the applications they belong to, so preparation starts with context instead of searching through old messages.",
      preview: <CalendarPreview />,
    },
    {
      eyebrow: "Analytics",
      title: "Turn activity into a useful signal.",
      description:
        "A focused dashboard gives you enough data to understand pace and response without turning your job search into a reporting exercise.",
      preview: <AnalyticsPreview />,
    },
  ];

  return (
    <section id="features" className="landing-soft-section border-y">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold text-brand">
            The product, not just the pitch
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            A workspace designed around the real rhythm of a job search.
          </h2>
          <p className="mt-4 text-muted-foreground">
            RoleNaviq connects the board, calendar and progress view so each
            screen answers a different question at the right moment.
          </p>
        </div>

        <div className="mt-16 space-y-16 lg:space-y-24">
          {showcases.map((item, index) => (
            <article
              key={item.title}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <span className="inline-flex rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                  {item.eyebrow}
                </span>

                <h3 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </div>

              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                {item.preview}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function InterviewPrepSection() {
  const previewRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const completed = Math.min(step, 3);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    let visible = false;
    const sync = () => {
      clearInterval(timer);
      setStep(motion.matches ? 3 : 0);
      if (visible && !motion.matches) {
        timer = setInterval(() => setStep(value => (value + 1) % 5), 1800);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.5 });
    if (previewRef.current) observer.observe(previewRef.current);
    motion.addEventListener("change", sync);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <section
      id="interview-prep"
      className="landing-soft-section border-y"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="lg:col-start-2 lg:row-start-1">
          <span className="inline-flex rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
            Interview prep
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Make a plan before the conversation.
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
            Interviews from your applications appear in one place. Keep a
            checklist, practice answers and notes together for each role.
          </p>
          <Button
            className="landing-demo-button landing-demo-button-dark mt-7"
            render={<Link to="/login?demo=1&returnTo=%2Fprep%2F" />}
          >
            Try interview prep
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div ref={previewRef} className="rounded-3xl border border-brand/20 bg-brand/5 p-4 sm:p-5 lg:col-start-1 lg:row-start-1">
          <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Your interview plan
                </p>
                <h3 className="mt-2 text-lg font-semibold">Frontend Engineer</h3>
                <p className="text-sm text-muted-foreground">Northstar Labs</p>
              </div>
              <span className="rounded-xl bg-brand/10 p-2.5 text-brand">
                <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-6 space-y-2" aria-hidden="true">
              {["Research the team and role", "Practice a project story", "Prepare your questions"].map((task, index) => (
                <div key={task} data-complete={index < completed} className={`landing-prep-task flex items-center gap-3 rounded-xl border px-3 py-3 text-sm ${index < completed ? "border-brand/30 bg-brand/10" : "bg-background"}`}>
                  <span className="landing-prep-check relative h-5 w-5 shrink-0 rounded-full border-2 border-brand/40">
                    <CheckCircle2 className="absolute -inset-0.5 h-5 w-5 text-brand" />
                  </span>
                  {task}
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
              <span>{completed === 3 ? "Ready for the conversation" : "Preparation in progress"}</span>
              <span>{completed} of 3 steps</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-brand/10">
              <div className="h-full rounded-full bg-brand transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${completed / 3 * 100}%` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArchitectureNode({
  icon,
  label,
  value,
  detail,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="relative rounded-2xl border bg-background p-4">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
        {icon}
      </span>
      <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
      <p className="mt-0.5 text-xs text-muted-foreground">{detail}</p>
    </div>
  );
}

function ArchitectureConnector({
  label,
  stage,
  vertical = false,
}: {
  label: string;
  stage: number;
  vertical?: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 py-1 text-center">
      <span
        className={`landing-architecture-connector ${vertical ? "landing-architecture-connector-vertical" : ""}`}
        aria-hidden="true"
      >
        <span
          className="landing-architecture-dot"
          style={{ animationDelay: `${stage * 1.6}s` }}
        />
        <ArrowRight className="relative z-10 h-4 w-4" />
      </span>
      <span className="text-[11px] font-medium text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

function GuidedTourSection() {
  const stepsRef = useRef<HTMLOListElement>(null);
  const [revealedSteps, setRevealedSteps] = useState(() => guidedTourSteps.map(() => false));
  const [activeSteps, setActiveSteps] = useState(() => guidedTourSteps.map(() => false));
  const canObserveSteps = typeof window !== "undefined" && "IntersectionObserver" in window;

  useEffect(() => {
    const steps = stepsRef.current;
    if (!steps || !("IntersectionObserver" in window)) return;
    const cards = Array.from(steps.children);

    const observer = new IntersectionObserver(entries => {
      const visibleCards = entries.filter(entry => entry.isIntersecting);
      if (visibleCards.length > 0) {
        setRevealedSteps(previous => previous.map((revealed, index) =>
          revealed || visibleCards.some(entry => entry.target === cards[index])
        ));
      }
      setActiveSteps(previous => previous.map((active, index) =>
        entries.find(entry => entry.target === cards[index])?.isIntersecting ?? active
      ));
    }, { rootMargin: "0px 0px -25% 0px", threshold: 0.6 });

    cards.forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="guided-tour" aria-labelledby="guided-tour-heading" className="border-y bg-background">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[#24523e] dark:text-[#c0e9ce]">New to RoleNaviq?</p>
          <h2 id="guided-tour-heading" className="mt-3 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">Take a short tour before you explore.</h2>
          <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
            Follow one example from the dashboard through an application to an interview plan. You can skip the tour at any point and keep exploring.
          </p>
          <Button size="lg" className="landing-demo-button landing-demo-button-dark mt-7" render={<Link to={guidedTourLogin} />}>
            Start guided tour <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <p className="mt-3 text-sm text-muted-foreground">Your demo workspace is separate from other visitors.</p>
        </div>

        <ol ref={stepsRef} className="landing-tour-steps grid gap-3" data-observed={canObserveSteps} aria-label="Guided tour steps">
          {guidedTourSteps.map((step, index) => (
            <li key={step.number} data-revealed={revealedSteps[index]} data-active={activeSteps[index]} className="flex gap-4 rounded-2xl border border-[#c8e1d0] bg-card p-4 shadow-sm dark:border-[#537c68] sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e1f1e6] text-sm font-bold text-[#24523e] dark:bg-[#315546] dark:text-[#d2f5de]" aria-hidden="true">{step.number}</span>
              <div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ExploreCtaSection() {
  return (
    <section
      id="demo"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="teal-hero relative overflow-hidden rounded-[2rem] border border-[#b8dfc6] px-6 py-12 shadow-xl shadow-[#244235]/10 sm:px-10 lg:px-14 lg:py-14 dark:border-[#416052]">
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 translate-x-1/3 -translate-y-1/3 rounded-full bg-white/70 blur-3xl dark:bg-brand/10" />

        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="teal-hero-kicker text-sm font-semibold">
              Ready to explore the route?
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              See the complete RoleNaviq workflow yourself.
            </h2>
            <p className="teal-hero-copy mt-3 max-w-2xl">
              Open the live demo and move through the dashboard, application
              board, calendar and interview preparation at your own pace.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              size="lg"
              className="landing-demo-button bg-[#194d3c] text-white hover:bg-[#267459] dark:bg-[#b9ead1] dark:text-[#173b30] dark:hover:bg-[#e3fae9]"
              render={<Link to="/login?demo=1" />}
            >
              Explore live demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-[#86b79c] bg-white/80 text-[#194d3c] hover:bg-white hover:text-[#194d3c] dark:border-[#b6dcc0]/50 dark:bg-white/5 dark:text-[#f3faf5] dark:hover:bg-white/15 dark:hover:text-white"
              render={<Link to="/register" />}
            >
              Create account
            </Button>
          </div>
        </div>

        <div className="teal-hero-detail relative mt-8 flex flex-col gap-3 rounded-2xl p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <KeyRound
              className="teal-hero-kicker h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            <span className="teal-hero-copy">
              Demo credentials are ready for you.
            </span>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
            <span>{DEMO_EMAIL}</span>
            <span className="teal-hero-copy">{DEMO_PASSWORD}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function EngineeringSection() {
  return (
    <section
      id="engineering"
      className="landing-engineering-section"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 border-b border-white/20 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="landing-engineering-kicker inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#102d2e]/25 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em]">
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              Engineering · Portfolio case study
            </span>
            <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
              One workspace, built from separate parts.
            </h2>
          </div>

          <p className="landing-engineering-copy max-w-md text-sm leading-6">
            A closer look at how the React workspace, Angular interview prep
            and shared API fit together.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="landing-engineering-kicker text-sm font-semibold">
              Modular full-stack architecture
            </p>
            <p className="landing-engineering-copy mt-4 max-w-xl leading-7">
              React and Angular are separate frontends on Vercel. They share
              one Express API on Render and MongoDB Atlas for user data, with
              access checked on the server.
            </p>

            <p className="landing-engineering-copy mt-7 text-xs font-semibold uppercase tracking-[0.18em]">
              Implemented
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {engineeringHighlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/20 bg-[#102d2e]/25 px-3 py-1.5 text-xs font-medium text-[#f8fcf7]"
                >
                  {item}
                </span>
              ))}
            </div>

            <p className="landing-engineering-kicker mt-7 text-xs font-semibold uppercase tracking-[0.18em]">
              Planned next
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {engineeringRoadmap.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-dashed border-[#b9ead1]/50 bg-[#102d2e]/25 px-3 py-1.5 text-xs font-medium text-[#e7ffef]"
                >
                  {item}
                </span>
              ))}
            </div>

            <p className="landing-engineering-copy mt-4 text-xs leading-5">
              Python/FastAPI job analysis and AI-assisted matching are future
              work; the current backend is a single, modular Express API.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/20 bg-background p-5 text-foreground shadow-2xl shadow-black/15 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">Production architecture</p>
                <p className="text-xs text-muted-foreground">
                  Route-based micro-frontends, one shared API.
                </p>
              </div>
              <ShieldCheck className="h-5 w-5 text-brand" aria-hidden="true" />
            </div>

            <div className="mt-6 grid items-stretch gap-3 sm:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)]">
              <ArchitectureNode
                icon={<Code2 className="h-5 w-5" aria-hidden="true" />}
                label="Workspace"
                value="React · Vite"
                detail="Main Vercel project"
              />
              <ArchitectureConnector label="/prep/" stage={0} />
              <ArchitectureNode
                icon={<BookOpenCheck className="h-5 w-5" aria-hidden="true" />}
                label="Interview prep"
                value="Angular"
                detail="Separate Vercel project · /prep/"
              />
            </div>

            <div className="sm:grid sm:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)]">
              <div className="flex justify-center">
                <ArchitectureConnector label="Both call /api/" stage={1} vertical />
              </div>
            </div>

            <div className="grid items-stretch gap-3 sm:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)]">
              <ArchitectureNode
                icon={<Server className="h-5 w-5" aria-hidden="true" />}
                label="Shared API"
                value="Node · Express"
                detail="Render · /api/"
              />
              <ArchitectureConnector label="data" stage={2} />
              <ArchitectureNode
                icon={<Database className="h-5 w-5" aria-hidden="true" />}
                label="Database"
                value="MongoDB"
                detail="Atlas"
              />
            </div>

            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              The main site serves React and routes <code>/prep/</code> to
              Angular. Both call <code>/api/</code>, which forwards requests to
              Express and then MongoDB Atlas.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border bg-muted/25 p-4">
                <KeyRound className="h-5 w-5 text-brand" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold">Secure sessions</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  JWT authentication is stored in HttpOnly cookies rather than
                  exposed to client-side JavaScript.
                </p>
              </div>

              <div className="rounded-2xl border bg-muted/25 p-4">
                <ShieldCheck
                  className="h-5 w-5 text-brand"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm font-semibold">Ownership enforced</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Application access is scoped to the signed-in user on the
                  server, not only hidden in the interface.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingPage() {
  useEffect(() => {
    void warmUpApi();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Brand />

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Landing page navigation"
          >
            <a
              href="#features"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Product
            </a>
            <a
              href="#workflow"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Workflow
            </a>
            <a
              href="#engineering"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Engineering
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" render={<Link to="/login" />}>
              Sign in
            </Button>

            <Button
              className="hidden sm:inline-flex"
              render={<Link to="/login?demo=1" />}
            >
              Explore demo
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b">
          <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-32 h-80 w-80 rounded-full bg-amber-300/8 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[0.88fr_1.12fr] lg:px-8 lg:py-32">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-card/80 px-3 py-1.5 text-sm font-medium shadow-sm">
                <Sparkles className="h-4 w-4 text-brand" aria-hidden="true" />
                Your career navigation control center
              </div>

              <h1 className="mt-7 max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                Your job search has a lot of moving parts.{" "}
                <span className="text-brand">
                  Navigate them without losing track.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
                RoleNaviq connects applications, interviews and progress into
                one clear route, so you always know where you are and what comes
                next.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  size="lg"
                  className="landing-demo-button landing-demo-button-dark"
                  render={<Link to="/login?demo=1" />}
                >
                  Explore live demo
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="border-brand/30 bg-brand/10 text-foreground hover:bg-brand/15"
                  render={<Link to={guidedTourLogin} />}
                >
                  Take guided tour
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  render={<Link to="/register" />}
                >
                  Create account
                </Button>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span>Applications</span>
                <span aria-hidden="true">·</span>
                <span>Kanban workflow</span>
                <span aria-hidden="true">·</span>
                <span>Interview calendar</span>
                <span aria-hidden="true">·</span>
                <span>Analytics</span>
              </div>
            </div>

            <HeroNavigationPreview />
          </div>
        </section>

        <ChaosToClarity />
        <WorkflowJourney />
        <ProductShowcase />
        <InterviewPrepSection />
        <GuidedTourSection />
        <ExploreCtaSection />
        <EngineeringSection />
      </main>

      <footer className="border-t bg-card/55">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr_0.8fr]">
            <div>
              <Brand />
              <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
                A full-stack portfolio project for navigating applications,
                interviews and job-search progress without losing track.
              </p>
              <div
                className="mt-5 inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground"
                title="The live demo is running from the deployed production application."
              >
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                Live production deployment
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Explore
              </p>
              <nav className="mt-4 flex flex-col items-start gap-3 text-sm">
                <a
                  href="#features"
                  className="transition-colors hover:text-brand"
                >
                  Product
                </a>
                <a
                  href="#workflow"
                  className="transition-colors hover:text-brand"
                >
                  Workflow
                </a>
                <Link
                  to="/login?demo=1"
                  className="transition-colors hover:text-brand"
                >
                  Live demo
                </Link>
              </nav>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Engineering
              </p>
              <div className="mt-4 flex flex-col items-start gap-3 text-sm">
                <a
                  href="#engineering"
                  className="transition-colors hover:text-brand"
                >
                  Architecture
                </a>
                <a
                  href="https://github.com/fhjoy/rolenaviq"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-brand"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 .7a11.3 11.3 0 0 0-3.6 22c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C16.9 4 17.9 4.3 17.9 4.3c.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.4 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.3 11.3 0 0 0 12 .7Z" />
                  </svg>
                  GitHub repository
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>Built by Faisal Hossain · Full-stack portfolio project</p>
            <p>RoleNaviq · Navigate your job search</p>
          </div>
          <div className="mt-6 border-t pt-5">
            <LegalLinks />
          </div>
        </div>
      </footer>
    </div>
  );
}
