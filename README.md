# Sriram Rajkumar’s portfolio

A static Astro site. Editable information lives in `content/`. The production build includes the fonts, illustrations, and résumé.

## Local preview

Use Node 24. Run `npm ci` once, then `npm run dev`. For a production preview, run `npm run build` followed by `npm run preview`.

## Editing

| Update | File |
| --- | --- |
| Name, introduction, social links, location, education, résumé path | `content/profile.yml` |
| Jobs, newest first | `content/experience.yml` |
| Awards, competition standings and coding profiles | `content/achievements.yml` |
| Current and completed certifications | `content/certifications.yml` |
| Project summaries, visuals, links and case studies | `content/projects/*.md` |

**Add a project.** Copy an existing project Markdown file, give it a unique filename, and edit its fields. The filename is its URL slug. Use a unique numeric `order` for placement. Set `featured: true` to place the project in the featured group. A Markdown body below the frontmatter creates a case-study page in either group. The homepage uses matching text rows for every project. Optional case-study photography belongs in `public/images/`; set `image` and descriptive `alt` text in the project file.

**Change jobs.** Add a row at the top of `experience.yml` with `company`, `role`, `dates`, and `details`. Update the previous job’s end date and your introduction if needed.

**Add a certification.** Replace the empty array in `certifications.yml` with a list, for example:

```yaml
- title: Your certification
  issuer: Credential issuer
  status: in-progress
```

When earned, use `status: earned` and optionally add `date: "2026-12"` and `url` with the credential link. The section hides when the list is empty.

**Add an achievement.** Set its group, title, and result. Add `featured: true` to show the same entry on the homepage. Optional fields are `date` and `url`. Quote dates to keep them as text.

**Replace the résumé.** Put your DOCX or PDF in `public/files/` and update `resume` in the profile. This file is publicly downloadable.

## Deployment

The workflow builds pull requests and deploys pushes to `main`. Select **GitHub Actions** in the repository’s **Settings → Pages → Build and deployment** before first publication. The build uses the repository name as its base path. For local deployment checks in PowerShell:

```powershell
$env:BASE_PATH = '/Portfolio'
npm run build
npm run preview
```

Open the printed preview address with `/Portfolio/` appended. Remove the session variable with `Remove-Item Env:BASE_PATH` to return to a root-path build.

[Build checklist](TODO.md)

**Profile photo.** Replace `public/images/sriram.jpg` or change `portrait` in `content/profile.yml` to another image under `public/`. Remove the field to hide the photo.
