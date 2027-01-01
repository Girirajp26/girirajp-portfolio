# Adding a project

Add only completed projects whose text the owner has approved. Each entry in the list
is published on `/projects`. If the list is ever empty, the page returns 404 and its links disappear.

1. Add an entry to `src/content/projects.ts`. Projects with pictures come first and fill a row; the rest sit in pairs.

   ```ts
   {
     slug: "",         // short unique id, e.g. "my-project"
     name: "",
     tagline: "",      // one sentence: what it does and for whom
     highlights: [],   // two to four facts: what you built, how, and the result
     technologies: [], // only what the project really uses
     links: [],        // optional: { label: "Source code", href: "https://..." }
   }
   ```

2. Optional: put an optimized picture in `src/assets/images/`, record its source in the README
   there, and add it to `src/content/project-images.ts` under the same slug, with `alt` text.
3. Move the project to "Confirmed and published" in [content-status.md](content-status.md).
4. Run `npm run check`. The page and gallery tests then cover the project automatically.

Before publishing, confirm that:

- every claim and number can be supported, and your own part is clear in team projects;
- nothing comes from an employer's internal systems, code, data or screenshots;
- any AI assistance is disclosed;
- links work and do not lead to private material.
