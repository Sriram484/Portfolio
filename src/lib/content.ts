import { readFileSync, existsSync } from "node:fs";
import { parse } from "yaml";
import { z } from "zod";

const required = z.string().trim().min(1);
const asset = required.refine(
  (path) => existsSync("public/" + path),
  "Missing public asset",
);
const link = z.object({ label: required, url: z.string().url() });
function read<T>(name: string, schema: z.ZodType<T>): T {
  return schema.parse(parse(readFileSync("content/" + name + ".yml", "utf8")));
}
export const profile = read(
  "profile",
  z.object({
    name: required,
    portrait: asset.optional(),
    role: required,
    intro: required,
    location: required,
    email: z.string().email(),
    github: z.string().url(),
    linkedin: z.string().url(),
    resume: asset,
    education: z.object({
      degree: required,
      institution: required,
      period: required,
      result: required,
    }),
  }),
);
export const experience = read(
  "experience",
  z.array(
    z.object({
      company: required,
      role: required,
      dates: required,
      details: required,
    }),
  ),
);
export const achievements = read(
  "achievements",
  z.array(
    z.object({
      group: required,
      title: required,
      result: required,
      featured: z.boolean().optional(),
      date: required.optional(),
      url: z.string().url().optional(),
    }),
  ),
);
export const certifications = read(
  "certifications",
  z.array(
    z.object({
      title: required,
      issuer: required,
      status: z.enum(["in-progress", "earned"]),
      date: required.optional(),
      url: z.string().url().optional(),
    }),
  ),
);
const project = z.object({
  headline: required.optional(),
  title: required,
  description: required,
  category: required,
  order: z.number(),
  featured: z.boolean().optional(),
  visual: z.enum(["traffic", "credential"]).optional(),
  image: asset.optional(),
  alt: required.optional(),
  tags: z.array(required),
  links: z.array(link),
});
const modules = import.meta.glob("../../content/projects/*.md", {
  eager: true,
}) as Record<string, { frontmatter: unknown; rawContent: () => string; Content: any }>;
export const projects = Object.entries(modules)
  .map(([path, entry]) => ({
    ...project.parse(entry.frontmatter),
    slug: path.split("/").pop()!.replace(/\.md$/, ""),
    hasStudy: Boolean(entry.rawContent().trim()),
    Content: entry.Content,
  }))
  .sort((a, b) => a.order - b.order);
export type Project = (typeof projects)[number];
