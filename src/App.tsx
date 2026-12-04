import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import "./portfolio.css";


const CV_FILES = ["cv/Glory-Ugochukwu-Customer-Success-CV.pdf", "cv/Glory-Ugochukwu-Customer-Support-CV.pdf"];
// Paste your Loom share link here (for example https://www.loom.com/share/abc123) to show your intro video in the About section.
const INTRO_VIDEO = "";
const EMAIL = "glorynugochukwu@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/glory-ugochukwu/";
const N1 = "https://app.notion.com/p/Project-1-RetailCore-Africa-Ltd-90-Day-Rescue-Recovery-33f1a82a192c80828d9bc6f96922dec7?source=copy_link";
const N2 = "https://app.notion.com/p/3461a82a192c801498b2dfbeaa9ac0ff";
const N3 = "https://app.notion.com/p/3751a82a192c800ebe01d6f08d36cbd9";

type Step = { what: string; why: string };
type Slide = {
  tag: string;
  title: string;
  body?: string;
  steps?: Step[];
  mets?: { v: string; l: string }[];
  img?: string;
  cap?: string;
  link?: boolean;
};
type Project = { id: string; name: string; sub: string; notion: string; note: string; slides: Slide[] };

const PROJECTS: Project[] = [
  {
    id: "retailcore",
    name: "RetailCore Africa",
    sub: "Account rescue",
    notion: N1,
    note: "Training project on a simulated account. The company is fictional and the work is documented in Notion.",
    slides: [
      {
        tag: "The situation",
        title: "A retail chain had stopped using what it bought",
        body: "RetailCore runs 10 stores and bought an inventory platform. When I took over, weekly logins had fallen from 290 to 72, NPS from +35 to +4, the main champion had gone quiet, and there were no handover notes.",
        mets: [
          { v: "290 to 72", l: "weekly logins" },
          { v: "+35 to +4", l: "NPS" },
          { v: "10", l: "stores" },
        ],
        img: "evidence/p1-mixpanel-dashboard.jpg",
        cap: "Usage dashboard I built in Mixpanel to see the drop clearly.",
      },
      {
        tag: "Step 1 and 2",
        title: "Understand before fixing",
        body: "A new CSM can easily jump to solutions. I slowed down first.",
        steps: [
          { what: "Mapped every stakeholder", why: "I needed to know who decides, who uses the product and who had gone silent." },
          { what: "Set up usage tracking", why: "Numbers show where the problem really is, so I am not guessing." },
        ],
        img: "evidence/p1-mixpanel-events.jpg",
        cap: "Event tracking showing which features people still used.",
      },
      {
        tag: "Step 3 and 4",
        title: "Turn the plan into a 90-day recovery board",
        steps: [
          { what: "Built a recovery plan on Trello", why: "Every action has an owner and a date, so the customer and my team see the same thing." },
          { what: "Re-onboarded the stores", why: "The team needed a simple restart, not a long training they had already ignored." },
        ],
        img: "evidence/p1-trello-board.jpg",
        cap: "The recovery board in Trello.",
      },
      {
        tag: "Step 5",
        title: "Keep it from slipping again",
        steps: [
          { what: "Tracked a health score and set up alerts", why: "Warning signs like falling logins show up early, long before a renewal call." },
          { what: "Opened the renewal conversation early", why: "No surprises at contract time for either side." },
        ],
        img: "evidence/p1-trello-cards.jpg",
        cap: "Task cards with the owners and the dates.",
      },
      {
        tag: "The result",
        title: "From at risk to renewed",
        mets: [
          { v: "34 to 84", l: "account health score" },
          { v: "Renewed", l: "renewal secured" },
        ],
        body: "Tools used: HubSpot, Mixpanel, Trello, Zapier, Apollo.io.",
        link: true,
      },
    ],
  },
  {
    id: "swifthaul",
    name: "SwiftHaul Logistics",
    sub: "Enterprise onboarding",
    notion: N2,
    note: "Training project on a simulated account. The company is fictional and the work is documented in Notion.",
    slides: [
      {
        tag: "The situation",
        title: "14 depots, 3 countries, one chance to get it right",
        body: "SwiftHaul had been burned by a failed software rollout before. I had 90 days to get all 14 depots across the UK, Ireland and the Netherlands using the platform, with seven key contacts to keep aligned.",
        mets: [
          { v: "14", l: "depots" },
          { v: "3", l: "countries" },
          { v: "90", l: "days" },
        ],
        img: "evidence/p2-timeline.jpg",
        cap: "The onboarding timeline from the project.",
      },
      {
        tag: "Step 1 and 2",
        title: "Do the quiet work before the kickoff",
        steps: [
          { what: "Reviewed the sales handover and studied their industry", why: "So the first call sounds like I already understand their business." },
          { what: "Mapped the stakeholders in each country", why: "Each person has a different say in whether the rollout works." },
        ],
      },
      {
        tag: "Step 3 and 4",
        title: "A phased plan and a 7-day quick start",
        steps: [
          { what: "Split the 90 days into Discovery and Setup, then rollout, then review", why: "Smaller phases are easier to deliver and to measure." },
          { what: "Wrote a 7-day quick-start playbook for depot teams", why: "Busy depot staff need a short path to their first win." },
          { what: "Planned for language needs in the Dutch depots", why: "Adoption fails when people cannot follow the instructions." },
        ],
      },
      {
        tag: "Step 5",
        title: "Keep the record straight in the CRM",
        steps: [
          { what: "Logged every email, note and activity in HubSpot", why: "Anyone on the team can pick up the account and know the full story." },
          { what: "Tracked a health score during onboarding", why: "A number each week shows which depot needs help next." },
        ],
        img: "evidence/p2-evidence-964.jpg",
        cap: "Contact activity logged in HubSpot.",
      },
      {
        tag: "Evidence",
        title: "Health tracking across the rollout",
        body: "A scorecard shows where each stage stands, so I can act before a small delay becomes a missed deadline.",
        img: "evidence/p2-health-score.jpg",
        cap: "Health score tracking from the project.",
      },
      {
        tag: "The result",
        title: "Every depot live by Day 90",
        mets: [
          { v: "14 of 14", l: "depots active" },
          { v: "+38", l: "NPS" },
        ],
        body: "Tools used: HubSpot, Trello, Loom, Canva, Notion.",
        link: true,
      },
    ],
  },
  {
    id: "novapay",
    name: "NovaPay",
    sub: "Technical account management",
    notion: N3,
    note: "Training project on a simulated account, still in progress. The audit and baseline are done and the later phases are being built.",
    slides: [
      {
        tag: "The situation",
        title: "5.8% of payments were failing and nobody had flagged it",
        body: "NovaPay is a fintech startup processing about £2.3M a month through Stripe. As the Technical Account Manager, I was asked to find out why so many payments were failing.",
        mets: [
          { v: "£2.3M", l: "monthly volume" },
          { v: "5.8%", l: "error rate" },
        ],
      },
      {
        tag: "Step 1",
        title: "Start with the business, not the code",
        steps: [
          { what: "Held a discovery conversation with their CTO", why: "A technical fix can be right and still miss what the business needs." },
          { what: "Built a technical account profile and stakeholder map", why: "Executives, engineers and product each judge success differently." },
        ],
      },
      {
        tag: "Step 2",
        title: "Audit the integration and record the baseline",
        steps: [
          { what: "Audited the Stripe integration end to end", why: "You can only improve what you have measured first." },
          { what: "Documented the integration health baseline", why: "It gives a before picture to compare every later change against." },
        ],
        img: "evidence/p3-baseline.jpg",
        cap: "The integration health baseline page.",
      },
      {
        tag: "What I found",
        title: "Five root causes",
        steps: [
          { what: "Weak error handling and unreliable webhooks", why: "Failed events were missed instead of retried." },
          { what: "Missing idempotency keys", why: "Retries can create duplicate or failed charges." },
          { what: "An outdated API version and no monitoring", why: "Problems were invisible until customers noticed." },
        ],
      },
      {
        tag: "Next",
        title: "The plan to bring errors under 0.5%",
        mets: [
          { v: "5.8%", l: "where we started" },
          { v: "Under 0.5%", l: "the target" },
        ],
        body: "I am also writing developer resources: an integration checklist and a webhook guide the engineers can follow. This project is still in progress.",
        link: true,
      },
    ],
  },
];

const CS = [
  { t: "Onboarding and adoption", d: "I map the customer's goals, build a phased plan and track activation until the product is part of their daily work." },
  { t: "Account management and renewals", d: "Regular check-ins, clear health tracking and early renewal conversations, so nobody is surprised at contract time." },
  { t: "Churn recovery", d: "When usage drops or a champion goes quiet, I find the cause and run a recovery plan together with the customer." },
  { t: "CRM and health tracking", d: "HubSpot workflows, clean customer records and health scorecards that show who needs attention this week." },
  { t: "Customer education", d: "Quick-start guides, short Loom walkthroughs and check-in agendas that help customers use more of the product." },
  { t: "Customer voice", d: "I turn feedback and NPS into clear notes for product and sales, so customers see their input acted on." },
];
const SUP = [
  { t: "Multi-channel support", d: "Email, chat and phone, handled with a calm, clear tone and a record of every conversation." },
  { t: "Queues that meet SLAs", d: "Triage, priorities and response targets, so urgent issues move first and nothing sits unseen." },
  { t: "Escalations with full context", d: "When engineers need to step in, they get the steps, the logs and the customer impact in one message." },
  { t: "Help articles", d: "Root cause analysis turned into simple guides that cut repeat tickets." },
  { t: "Technical troubleshooting", d: "I can read logs, reproduce issues and work through billing, access and API problems, then explain the fix in plain language." },
  { t: "Quality and feedback loop", d: "Tracking first-contact resolution and patterns in tickets, then sharing what to fix upstream." },
];

const REV = [
  { t: "Lead and enquiry follow-up", d: "Quick, friendly replies and clear next steps, so interested customers do not go cold." },
  { t: "CRM and pipeline hygiene", d: "Clean HubSpot records and up-to-date deal notes, so sales always knows where each account stands." },
  { t: "Renewals and upsell handoffs", d: "I spot the right moment to renew or expand, then hand over to sales with the full customer story." },
  { t: "Client documentation and coordination", d: "Keeping paperwork, developers and legal teams moving together so clients are never left waiting." },
];

const WALK = [
  {
    q: "Managing 200+ client accounts from first conversation to after-sales",
    ctx: "Home ownership programme at a property firm, 200+ client accounts",
    a: [
      ["Situation", "I managed more than 200 client accounts on a high-value home ownership programme. Each client was making one of the biggest purchases of their life, so trust and clear communication mattered at every step."],
      ["What I did", "I stayed with each account through the full lifecycle: the first conversation, understanding what the client needed, then coordinating with the developers and the legal team so the paperwork and the property moved forward together. After the sale I kept in touch and brought clients options in expanded portfolios when it suited them."],
      ["Why it worked", "Clients always knew who to ask and what happened next. Nobody had to chase for updates."],
      ["Result", "Revenue grew 12% and I was named Best Account Performer."],
    ],
  },
  {
    q: "Solving customer problems that needed engineering",
    ctx: "Customer Success Representative on a messaging platform with 50,000+ users",
    a: [
      ["Situation", "Customers on a bulk messaging platform contacted us about access, billing and messages that failed to deliver. Some of these needed an engineer."],
      ["What I did", "I first reproduced the problem and checked the facts. If I could fix it, I did. If not, I escalated to engineering with the steps, the evidence and the customer impact in one message, then kept the customer updated in plain language."],
      ["What I changed", "After a fix, I wrote a short help article from the root cause, so the next customer could solve it alone."],
      ["Result", "I kept a 98% first-contact resolution rate and met the response targets."],
    ],
  },
  {
    q: "Turning manual bookings into a CRM workflow",
    ctx: "Customer Success and Operations Coordinator, 50+ recurring client accounts",
    a: [
      ["Situation", "Bookings and client follow-ups were handled by hand, so confirmations could slip."],
      ["What I did", "I set up CRM workflows and a clear booking process, so each client had a next step and a reminder. I also trained new team members to use it."],
      ["Result", "Confirmed bookings rose 30%, the business grew 35% year on year, and response efficiency improved by 20%."],
    ],
  },
];

const AI_SUPPORT = ["AI chatbots and reply drafts", "Ticket triage and routing", "Conversation summaries", "Help article drafts"];
const AI_SUCCESS = ["Health scoring and churn signals", "Call and meeting notes", "Feedback analysis", "Drafting check-ins", "Workflow automation"];

const SKILLS = ["Customer onboarding", "Account management", "Renewals", "Churn recovery", "Account health scoring", "Escalation handling", "Help articles", "Stakeholder communication", "Customer feedback and NPS", "CRM management", "Workflow automation", "AI-assisted support", "Clear writing"];

const VOICES = [
  { q: "If you are looking for a top-notch customer service professional, Glory is the right choice.", n: "Esther Folorunsho", r: "Virtual Assistant Professional" },
  { q: "Glory is an outstanding customer support professional who handled high volumes of enquiries efficiently.", n: "Ruth Thesharuthy", r: "UX Designer" },
];

const LEGS = [
  { d: "Days 1 to 5", t: "Learn the product and the people", l: ["Use the product as a customer would", "Read handover notes and past tickets", "Meet my manager, sales and support", "Learn the tools: CRM, support desk, dashboards"] },
  { d: "Days 6 to 10", t: "Know my accounts", l: ["List every account with renewal date and owner", "Check health and usage for each one", "Flag the accounts at risk", "Write down questions for each champion"] },
  { d: "Days 11 to 20", t: "Start real conversations", l: ["Introduction calls with key customers", "Learn their goals in their own words", "Fix one quick win per priority account", "Keep notes clean in the CRM"] },
  { d: "Days 21 to 30", t: "Show early value", l: ["Share a first health report", "Agree success plans with top accounts", "Suggest improvements to the process", "Present a 60 to 90 day plan"] },
];

const EXPERIENCE = [
  { p: "2025 to now", r: "Full-time Customer Success and technical training", o: "Independent, remote", d: "CustomerSuccessU.org certifications, Cloud Solutions Architect and Google IT Support. I also built NeoApp, a serverless web app on AWS." },
  { p: "2022 to now", r: "Customer Success and Operations Coordinator", o: "Happy Belly Events Center, remote advisory", d: "I look after 50+ recurring client accounts. CRM and booking workflows lifted confirmed bookings by 30% and supported 35% year-on-year revenue growth. Training new team members improved response efficiency by 20%." },
  { p: "May to Sep 2022", r: "Customer Success Representative", o: "Interbound Media Managers, contract", d: "Onboarded and supported businesses on a messaging platform with 50,000+ users. I held a 98% first-contact resolution rate, met SLAs, escalated to engineering and wrote help articles from root cause analysis." },
  { p: "2019 to 2022", r: "Customer care, then Account Executive and Customer Success Manager", o: "A high-value home ownership programme at a property firm", d: "I managed 200+ client accounts through the full lifecycle, working with developers and legal teams. Revenue grew 12% and I was named Best Account Performer." },
];
const TOOLS = ["n8n", "Gemini", "HubSpot", "Zendesk", "Intercom", "Mixpanel", "Trello", "Asana", "Jira", "Zapier", "Postman", "Notion", "Slack", "Google Workspace", "Microsoft 365"];
const CREDS = [
  { t: "Customer Success certifications", s: "CustomerSuccessU.org" },
  { t: "Customer Success, Onboarding and TAM training", s: "Digital Witch" },
  { t: "Google IT Support Professional Certificate", s: "Google, 2025" },
  { t: "Cloud Solutions Architect training", s: "NeoCloud, 2025" },
  { t: "Asana Workflow Specialist", s: "Asana, 2026" },
  { t: "Lead Forward", s: "McKinsey, 2025" },
  { t: "AWS Educate", s: "Amazon Web Services, 2025" },
  { t: "BA English", s: "University of Abuja. PGD Mass Communication in progress." },
];
const CASES = [
  { t: "Project 1: RetailCore Africa, 90-day rescue and recovery", d: "How I took over a quiet account, found the cause and planned the recovery, with every step written down.", h: N1 },
  { t: "Project 2: SwiftHaul Logistics, enterprise onboarding", d: "Stakeholder map, 90-day plan, quick-start playbook, tools and the customer success plan with a risk register.", h: N2 },
  { t: "Project 3: NovaPay, technical account management", d: "Discovery, integration audit, health baseline and developer resources for a payments integration.", h: N3 },
];

const WRITING = [
  { t: "Seeing Cloud Differently: the AWS Well-Architected Framework", d: "How design choices around reliability and security change what real users experience.", h: "https://dev.to/glory_ugochukwu_57b6cf663/seeing-cloud-differently-my-experience-with-the-aws-well-architected-framework-2o52" },
  { t: "Understanding Listener Rules in AWS", d: "A beginner-friendly guide to traffic routing, explained with everyday online shopping examples.", h: "https://dev.to/glory_ugochukwu_57b6cf663/understanding-listener-rules-in-aws-a-beginner-friendly-guide-with-jumia-temu-examples-26f9" },
  { t: "Deploying a Secure Static Website with S3 and CloudFront", d: "A practical walkthrough of hosting and securing a site people can rely on.", h: "https://dev.to/glory_ugochukwu_57b6cf663/deploying-a-secure-static-website-using-amazon-s3-and-cloudfront-2oml" },
];

function Mark() {
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label="Glory Ugochukwu monogram" fill="none">
      <path className="mark-stroke" d="M46.14 17.86A20 20 0 1 0 52 32L36 32" />
      <circle className="mark-dot" cx="54" cy="21" r="3.4" />
    </svg>
  );
}

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !("IntersectionObserver" in window)) {
      setV(to);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <b ref={ref}>
      {v.toLocaleString("en-US")}
      {suffix}
    </b>
  );
}

function Deck() {
  const [pi, setPi] = useState(0);
  const [si, setSi] = useState(0);
  const [auto, setAuto] = useState(false);
  const [zoom, setZoom] = useState<string | null>(null);
  const p = PROJECTS[pi];
  const total = p.slides.length;
  const s = p.slides[si];

  useEffect(() => {
    if (!auto) return;
    const id = window.setTimeout(() => {
      if (si < total - 1) setSi(si + 1);
      else setAuto(false);
    }, 9000);
    return () => window.clearTimeout(id);
  }, [auto, si, total]);

  const pick = (i: number) => {
    setPi(i);
    setSi(0);
    setAuto(false);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") setSi(Math.min(total - 1, si + 1));
    if (e.key === "ArrowLeft") setSi(Math.max(0, si - 1));
  };

  return (
    <div>
      <div className="ptabs" role="tablist" aria-label="Choose a project">
        {PROJECTS.map((x, i) => (
          <button key={x.id} role="tab" aria-selected={i === pi} className="ptab" onClick={() => pick(i)}>
            Project {i + 1}: {x.name}
            <small>{x.sub}</small>
          </button>
        ))}
      </div>
      <div className="deck" tabIndex={0} onKeyDown={onKey} aria-label={`${p.name} presentation. Use the arrow keys to move between slides.`}>
        <div className="dtop">
          <span>{p.name.toUpperCase()}</span>
          <span>
            {si + 1} / {total}
          </span>
        </div>
        <div className="bar">
          <i style={{ width: `${((si + 1) / total) * 100}%` }} />
        </div>
        <div key={`${p.id}-${si}`} className={s.img ? "slide" : "slide solo"}>
          <div>
            <span className="tag">{s.tag}</span>
            <h3>{s.title}</h3>
            {s.body && <p>{s.body}</p>}
            {s.steps && (
              <ul className="todo">
                {s.steps.map((st) => (
                  <li key={st.what}>
                    <b>{st.what}</b>
                    <span>
                      <em>Why: </em>
                      {st.why}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {s.mets && (
              <div className="mets">
                {s.mets.map((m) => (
                  <div className="met" key={m.l}>
                    <b>{m.v}</b>
                    <span>{m.l}</span>
                  </div>
                ))}
              </div>
            )}
            {s.link && (
              <a className="notion" href={p.notion} target="_blank" rel="noreferrer">
                Read every step in Notion
              </a>
            )}
          </div>
          {s.img && (
            <figure className="shot">
              <div className="win">
                <img src={s.img} alt={s.cap ?? s.title} loading="lazy" onClick={() => setZoom(s.img ?? null)} />
              </div>
              <figcaption>{s.cap} Click to enlarge.</figcaption>
            </figure>
          )}
        </div>
        <div className="dnav">
          <div className="dots">
            {p.slides.map((_, i) => (
              <button key={i} aria-label={`Go to slide ${i + 1}`} aria-current={i === si} onClick={() => setSi(i)} />
            ))}
          </div>
          <div className="dctl">
            <button className="reel-btn" onClick={() => setAuto(!auto)}>
              {auto ? "Pause" : "Play"}
            </button>
            <button className="reel-btn" onClick={() => setSi(Math.max(0, si - 1))} disabled={si === 0}>
              Back
            </button>
            <button className="reel-btn" onClick={() => setSi(Math.min(total - 1, si + 1))} disabled={si === total - 1}>
              Next
            </button>
          </div>
        </div>
      </div>
      <p className="note">{p.note}</p>
      {zoom && (
        <div className="lb" onClick={() => setZoom(null)} role="dialog" aria-label="Enlarged screenshot">
          <img src={zoom} alt="Enlarged project screenshot" />
        </div>
      )}
    </div>
  );
}

function Services() {
  const [role, setRole] = useState<"cs" | "support">("cs");
  useEffect(() => {
    const r = new URLSearchParams(window.location.search).get("role");
    if (r === "support") setRole("support");
    const h = () => {
      if (window.location.hash === "#support") setRole("support");
      if (window.location.hash === "#cs") setRole("cs");
    };
    h();
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  }, []);
  const list = role === "cs" ? CS : SUP;
  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Choose a service area">
        <button role="tab" className="tab" aria-selected={role === "cs"} onClick={() => setRole("cs")}>
          Customer Success
        </button>
        <button role="tab" className="tab" aria-selected={role === "support"} onClick={() => setRole("support")}>
          Customer Support
        </button>
      </div>
      <div className={role === "support" ? "svc support" : "svc"} key={role}>
        {list.map((x, i) => (
          <div className="card" key={x.t} style={{ animationDelay: `${i * 70}ms` }}>
            <div className="n">{i + 1}</div>
            <h3>{x.t}</h3>
            <p>{x.d}</p>
          </div>
        ))}
      </div>
      {role === "cs" && (
        <div className="rev">
          <h3>Also: revenue-side support</h3>
          <p>My sales background means I work well with the sales team too.</p>
          <div className="revgrid">
            {REV.map((x) => (
              <div key={x.t}>
                <b>{x.t}</b>
                <span>{x.d}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  useReveal();
  const [calm, setCalm] = useState(false);
  const [hasCv, setHasCv] = useState(false);
  const loomId = INTRO_VIDEO.match(/loom\.com\/(?:share|embed)\/([a-zA-Z0-9]+)/)?.[1];
  useEffect(() => {
    setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    // The CV button only shows when the PDFs have been added to the cv folder.
    fetch(CV_FILES[0], { method: "HEAD" })
      .then((r) => setHasCv(r.ok && (r.headers.get("content-type") ?? "").includes("pdf")))
      .catch(() => setHasCv(false));
  }, []);
  return (
    <div className="pf">
      <header className="nav">
        <div className="wrap">
          <a className="brand" href="#top" aria-label="Glory Ugochukwu, home">
            <Mark />
            <span>Glory Ugochukwu</span>
          </a>
          <nav className="links" aria-label="Sections">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#first30">First 30 days</a>
            <a href="#experience">Experience</a>
          </nav>
          <div className="navright">
            {hasCv && (
              <details className="navcv">
                <summary>Resume</summary>
                <div>
                  <a href={CV_FILES[0]} target="_blank" rel="noreferrer">
                    Customer Success resume
                  </a>
                  <a href={CV_FILES[1]} target="_blank" rel="noreferrer">
                    Customer Support resume
                  </a>
                </div>
              </details>
            )}
            <a className="btn sm" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero dark">
          <div className="wrap">
            <div>
              <span className="open">
                <i />
                Open to work. Remote. Global.
              </span>
              <h1>
                I help customers <em>get value</em> and stay.
              </h1>
              <p className="lede">
                Customer Success and Customer Support professional with 5+ years across onboarding, account management, renewals and SaaS support. Below you will find the work I take on, and three projects explained step by step.
              </p>
              <div className="cta-row">
                <a className="btn" href="#contact">
                  Get in touch
                </a>
                <a className="btn ghost" href="#projects">
                  Watch the project walkthroughs
                </a>
              </div>
              <div className="pick">
                I am looking for:
                <a href="?role=cs#services">Customer Success roles</a>
                <a href="?role=support#services">Customer Support roles</a>
              </div>
            </div>
            <div className="portrait rv">
              <div className="blob b1" />
              <div className="blob b2" />
              <div className="blob b3" />
              <div className="frame">
                <img src="media/headshot.jpg" alt="Glory Ugochukwu" width={846} height={1126} />
              </div>
              <div className="chip c1">
                <b>98%</b>first-contact resolution
              </div>
              <div className="chip c2">
                <b>200+</b>accounts managed
              </div>
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="wrap grid">
            <div className="stat rv">
              <Count to={50} suffix="+" />
              <span>recurring client accounts today</span>
            </div>
            <div className="stat rv d1">
              <Count to={200} suffix="+" />
              <span>accounts through the full lifecycle</span>
            </div>
            <div className="stat rv d2">
              <Count to={30} suffix="%" />
              <span>lift in confirmed bookings</span>
            </div>
            <div className="stat rv d3">
              <Count to={50000} suffix="+" />
              <span>users on the platform I supported</span>
            </div>
          </div>
        </section>

        <section className="sec" id="about">
          <div className="wrap about">
            {loomId ? (
              <div className="vid rv">
                <iframe
                  src={`https://www.loom.com/embed/${loomId}`}
                  title="Introduction from Glory Ugochukwu"
                  allowFullScreen
                  style={{ width: "100%", aspectRatio: "16 / 9", border: 0, display: "block" }}
                />
                <span>Meet me in 90 seconds</span>
              </div>
            ) : (
            <div className="vid rv">
                <video
                  src="media/client-call.mp4"
                  poster="media/client-call-poster.jpg"
                  muted
                  loop
                  playsInline
                  autoPlay={!calm}
                  controls={calm}
                  preload="metadata"
                  aria-label="Glory on a client call at her workspace"
                />
                <span>On a client call</span>
              </div>
            )}
            <div className="rv d1">
              <span className="eyebrow">My journey</span>
              <h2>From selling to supporting to helping customers succeed</h2>
              <p className="lede">
                I started in sales and customer care, grew into account management, and learned that the work I enjoy most is helping people get real value from what they bought. I now work in Customer Success and support, and I keep sharpening it with certifications and practical projects.
              </p>
              <ul className="steps">
                <li>Sales and customer care</li>
                <li>Account management</li>
                <li>SaaS support</li>
                <li>Customer Success</li>
                <li>Technical account work</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="sec tint" id="services">
          <div className="wrap">
            <span className="eyebrow">Services</span>
            <h2 className="rv">The work I take on</h2>
            <p className="lede rv d1">Choose the side you are hiring for. I do both, and the two feed each other.</p>
            <div className="rv d2">
              <Services />
            </div>
            <div className="auto rv">
              <h3>Automation and AI</h3>
              <p>
                I built an n8n workflow that takes a customer enquiry from a form, email or message, uses Gemini to read it and sort it, and sends it to the right person. I use AI to save time and always review before anything reaches a customer. I hold the Asana Workflow Specialist certification.
              </p>
              <div className="aicols">
                <div>
                  <b>In support</b>
                  <div className="pills">
                    {AI_SUPPORT.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <b>In customer success</b>
                  <div className="pills">
                    {AI_SUCCESS.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sec dark" id="projects">
          <div className="wrap">
            <span className="eyebrow">Project walkthroughs</span>
            <h2 className="rv">Three customer accounts, explained step by step</h2>
            <p className="lede rv d1">
              Each presentation shows the situation, what I did and why, with screenshots from my own working files. Use the arrows, the dots or the Play button.
            </p>
            <div className="rv d2">
              <Deck />
            </div>
          </div>
        </section>

        <section className="sec" id="first30">
          <div className="wrap">
            <span className="eyebrow">If you hire me</span>
            <h2 className="rv">My first 30 days as your new CSM</h2>
            <p className="lede rv d1">A simple path from learning, to knowing my accounts, to showing early value.</p>
            <div className="map rv d2">
              <svg viewBox="0 0 1000 200" aria-hidden="true">
                <path className="route" d="M60 120 C 200 20, 300 20, 340 100 S 520 190, 660 100 S 840 20, 940 110" />
                <path className="route-draw" pathLength={1} d="M60 120 C 200 20, 300 20, 340 100 S 520 190, 660 100 S 840 20, 940 110" />
                {[
                  [60, 120, "p1", "#2EC4B6"],
                  [340, 100, "p2", "#FF9F5A"],
                  [660, 100, "p3", "#FF6F7D"],
                  [940, 110, "p4", "#0F4C5C"],
                ].map(([x, y, c, f], i) => (
                  <g key={String(c)} className={`pin ${c}`}>
                    <circle cx={x as number} cy={y as number} r="26" fill={f as string} />
                    <text x={x as number} y={(y as number) + 7} textAnchor="middle" fontSize="22" fontWeight="700" fill="#fff">
                      {i + 1}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
            <div className="legs">
              {LEGS.map((l, i) => (
                <div className={`leg rv d${i + 1}`} key={l.d}>
                  <div className="d">{l.d}</div>
                  <h3>{l.t}</h3>
                  <ul>
                    {l.l.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec tint" id="walkthroughs">
          <div className="wrap">
            <span className="eyebrow">My real work</span>
            <h2 className="rv">What I did in my past roles: the problem, the fix and the result</h2>
            <p className="lede rv d1">Three pieces of work from my previous roles, told as the situation, what I did, why it worked and the result.</p>
            <div className="walk">
              {WALK.map((w, i) => (
                <details className={`wk rv d${i + 1}`} key={w.q}>
                  <summary>
                    <span>{w.q}</span>
                    <small>{w.ctx}</small>
                    <em>{w.a[w.a.length - 1][1]}</em>
                  </summary>
                  <dl>
                    {w.a.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              ))}
            </div>
            <div className="voices">
              {VOICES.map((v, i) => (
                <figure className={`voice rv d${i + 1}`} key={v.n}>
                  <blockquote>{v.q}</blockquote>
                  <figcaption>
                    <b>{v.n}</b>, {v.r}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="experience">
          <div className="wrap">
            <span className="eyebrow">Track record</span>
            <h2 className="rv">Experience</h2>
            <div className="xp">
              {EXPERIENCE.map((x, i) => (
                <div className={`xi rv d${(i % 3) + 1}`} key={x.r + x.p}>
                  <div className="p">{x.p}</div>
                  <div>
                    <h3>{x.r}</h3>
                    <div className="o">{x.o}</div>
                    <p>{x.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="two">
              <div className="rv">
                <h3>Skills</h3>
                <div className="pills" style={{ marginBottom: 26 }}>
                  {SKILLS.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <h3>Tools</h3>
                <div className="pills">
                  {TOOLS.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="rv d1">
                <h3>Learning and credentials</h3>
                <ul className="cred">
                  {CREDS.map((c) => (
                    <li key={c.t}>
                      <b>{c.t}</b>
                      <span>{c.s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <h3 style={{ marginTop: 48 }}>Case studies in Notion: how I record my CSM work</h3>
            <p className="lede">I write down every step, the reason for it and the evidence, so another person can follow the work.</p>
            <div className="scroll">
              {CASES.map((w) => (
                <a key={w.h} href={w.h} target="_blank" rel="noreferrer">
                  <b>{w.t}</b>
                  <span>{w.d}</span>
                </a>
              ))}
            </div>
            <h3 style={{ marginTop: 32 }}>Writing</h3>
            <div className="scroll">
              {WRITING.map((w) => (
                <a key={w.h} href={w.h} target="_blank" rel="noreferrer">
                  <b>{w.t}</b>
                  <span>{w.d}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="sec contact" id="contact">
          <div className="wrap">
            <span className="eyebrow">Next step</span>
            <h2 className="rv">Let us talk about your customers</h2>
            <a className="mail rv d1" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <div className="cta-row" style={{ justifyContent: "center" }}>
              <a className="btn" href={`mailto:${EMAIL}`}>
                Get in touch
              </a>
              <a className="btn ghost" href={LINKEDIN} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="foot">
        <span>Glory Ugochukwu. Open to work. Remote. Global.</span>
        {hasCv && (
        <details className="cvmenu">
          <summary>Resume</summary>
          <div>
            <a href="cv/Glory-Ugochukwu-Customer-Success-CV.pdf" target="_blank" rel="noreferrer">
              Customer Success resume
            </a>
            <a href="cv/Glory-Ugochukwu-Customer-Support-CV.pdf" target="_blank" rel="noreferrer">
              Customer Support resume
            </a>
          </div>
        </details>
        )}
      </footer>
    </div>
  );
}
