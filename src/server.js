import cors from "cors";
import express from "express";
import {
  activities,
  company,
  faqs,
  features,
  officers,
  posts,
  pricing,
  roadmap,
  stats,
  testimonials,
  tools,
} from "./data.js";
import { addSubmission, listSubmissions } from "./store.js";

const app = express();
const port = Number(process.env.PORT) || 4000;
const allowedOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:3000";

app.use(
  cors({
    origin: allowedOrigin.split(",").map((value) => value.trim()),
  }),
);
app.use(express.json({ limit: "200kb" }));

function requireFields(body, fields) {
  const missing = fields.filter((field) => !String(body?.[field] || "").trim());
  return missing;
}

app.get("/api/health", async (_req, res) => {
  const submissions = await listSubmissions();
  res.json({
    ok: true,
    service: "cafemanager-api",
    tier: "application",
    submissions,
  });
});

app.get("/api/company", (_req, res) => {
  res.json({ company, officers, activities });
});

app.get("/api/stats", (_req, res) => {
  res.json({ stats });
});

app.get("/api/features", (_req, res) => {
  res.json({ features });
});

app.get("/api/features/:slug", (req, res) => {
  const feature = features.find((item) => item.slug === req.params.slug);
  if (!feature) {
    return res.status(404).json({ error: "Feature not found" });
  }
  const related = posts.find((post) => post.featureSlug === feature.slug);
  res.json({ feature, guide: related || null });
});

app.get("/api/pricing", (_req, res) => {
  res.json(pricing);
});

app.get("/api/faqs", (req, res) => {
  const scope = req.query.scope;
  if (scope === "home") {
    return res.json({ faqs: faqs.slice(0, 4) });
  }
  if (scope === "pricing") {
    return res.json({ faqs: faqs.slice(4) });
  }
  res.json({ faqs });
});

app.get("/api/testimonials", (_req, res) => {
  res.json({ testimonials });
});

app.get("/api/blog", (_req, res) => {
  res.json({
    posts: posts.map(({ body, ...rest }) => rest),
  });
});

app.get("/api/blog/:slug", (req, res) => {
  const post = posts.find((item) => item.slug === req.params.slug);
  if (!post) {
    return res.status(404).json({ error: "Article not found" });
  }
  const others = posts
    .filter((item) => item.slug !== post.slug)
    .map(({ body, ...rest }) => rest);
  res.json({ post, related: others.slice(0, 3) });
});

app.get("/api/roadmap", (_req, res) => {
  res.json(roadmap);
});

app.get("/api/tools", (_req, res) => {
  res.json({ tools });
});

app.post("/api/contact", async (req, res) => {
  const missing = requireFields(req.body, ["name", "email", "subject", "message"]);
  if (missing.length) {
    return res.status(400).json({ error: `Missing: ${missing.join(", ")}` });
  }
  const record = await addSubmission("contact", {
    name: req.body.name.trim(),
    email: req.body.email.trim(),
    subject: req.body.subject.trim(),
    message: req.body.message.trim(),
  });
  res.status(201).json({
    ok: true,
    id: record.id,
    message: "Thanks — we will reply within 24 hours.",
  });
});

app.post("/api/demo", async (req, res) => {
  const missing = requireFields(req.body, ["name", "email", "cafeName"]);
  if (missing.length) {
    return res.status(400).json({ error: `Missing: ${missing.join(", ")}` });
  }
  const record = await addSubmission("demo", {
    name: req.body.name.trim(),
    email: req.body.email.trim(),
    cafeName: req.body.cafeName.trim(),
    locations: req.body.locations || "1",
    phone: req.body.phone || "",
    notes: req.body.notes || "",
    plan: req.body.plan || "single",
  });
  res.status(201).json({
    ok: true,
    id: record.id,
    message: "Demo request received. We will email a time within one business day.",
  });
});

app.post("/api/questions", async (req, res) => {
  const missing = requireFields(req.body, ["email", "question"]);
  if (missing.length) {
    return res.status(400).json({ error: `Missing: ${missing.join(", ")}` });
  }
  const record = await addSubmission("question", {
    email: req.body.email.trim(),
    question: req.body.question.trim(),
  });
  res.status(201).json({
    ok: true,
    id: record.id,
    message: "Question received. Our team will follow up by email.",
  });
});

app.post("/api/feature-requests", async (req, res) => {
  const missing = requireFields(req.body, ["email", "request"]);
  if (missing.length) {
    return res.status(400).json({ error: `Missing: ${missing.join(", ")}` });
  }
  const record = await addSubmission("feature-request", {
    email: req.body.email.trim(),
    request: req.body.request.trim(),
  });
  res.status(201).json({
    ok: true,
    id: record.id,
    message: "Feature request saved. Thank you for shaping the roadmap.",
  });
});

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(port, () => {
  console.log(`CafeManager API listening on http://localhost:${port}`);
});
