---
name: add-project
description: Add, edit, or remove a project card on the Project Hub home page.
---

# Add / Edit a Project Card

Use when adding, updating, or removing a project on the hub. Cards are pure data in `src/components/Projects.jsx`; no new component is needed.

## Location
The `projects` array in `src/components/Projects.jsx` is the single source of project cards. Each entry is rendered generically by `src/components/ProjectCard.jsx`.

## Card shape
```js
{
  title: "…",        // required — heading; also the React key, so keep titles unique
  description: "…",  // required — one or two sentences
  page: "https://…", // optional — live demo / project page → "Open project page" link
  repo: "https://…", // optional — source repository → "Source" link
  tags: ["…", "…"],  // optional — short labels, rendered as pills
}
```

## Procedure
1. Add or update an object in the `projects` array.
2. Cards render automatically in array order in the `#projects` grid.
3. Verify: `npm run lint && npm run build`.

## Notes
- No schema or TypeScript; match the shape and tone of existing entries.
- Card styling is generic (`.project-card` in `src/App.css`); no per-card CSS is expected.
- Omit `page` for API/CLI-only projects that have no web page.
