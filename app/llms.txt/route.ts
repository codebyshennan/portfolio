// app/llms.txt/route.ts
import { getAllPublished } from "lib/content";
import { hideVentures, withoutHiddenVentures } from "lib/seo";

export const dynamic = "force-dynamic";

export function GET() {
  const posts = withoutHiddenVentures(getAllPublished());
  const blogs = posts.filter((p) => p.category === "Blog");
  const projects = posts.filter((p) => p.category === "Project");

  const blogLines = blogs
    .map(
      (p) =>
        `- [${p.title}](https://byshennan.com/blog/${p.slug}): ${p.description}`
    )
    .join("\n");

  const projectLines = projects
    .map(
      (p) =>
        `- [${p.title}](https://byshennan.com/projects/${p.slug}): ${p.description}`
    )
    .join("\n");

  const summary = hideVentures
    ? "Builder-investor based in Southeast Asia. Lead Engineer at ShiftControl (shiftcontrol.io), an AI-native IT operations platform for Google Workspace. Previously the sole engineer at Iterative (iterative.vc), an early-stage VC fund investing across SEA and South Asia."
    : "Builder-investor based in Southeast Asia. Lead Engineer at ShiftControl (shiftcontrol.io), an AI-native IT operations platform for Google Workspace. Previously the sole engineer at Iterative (iterative.vc), an early-stage VC fund investing across SEA and South Asia. Runs x-collective across fracxional, wxrkflows, innxvate, and nxrratives.";

  const ventureContactLines = hideVentures
    ? ""
    : `
- fracxional: https://fracxional.com
- wxrkflows: https://w6w.site
- innxvate: https://innxvate.org
- nxrratives: https://nxrratives.com`;

  const content = `# Shen Nan Wong

> ${summary}

## Pages

- [Home](https://byshennan.com): Introduction, social links, and blog stats.
- [About](https://byshennan.com/about): Career timeline, tech stack, and background.
- [Blog](https://byshennan.com/blog): Essays on data engineering, AI systems, venture, and life in SEA.
- [Projects](https://byshennan.com/projects): Side projects and open-source work.

## Blog Posts

${blogLines}

## Projects

${projectLines}

## Contact

- LinkedIn: https://www.linkedin.com/in/wongshennan/
- GitHub: https://github.com/codebyshennan
- Substack: https://byshennan.substack.com/${ventureContactLines}
- ShiftControl: https://shiftcontrol.io
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
