import {
  approach,
  contact,
  faq,
  forward,
  hero,
  process,
  services,
  site,
  stack,
  work,
} from "@/content/site";

/**
 * The site as plain markdown for language models, following the llms.txt
 * convention (llmstxt.org): a title, a one-line summary, then sections.
 *
 * Built from the same content module as the page, so the human and machine
 * views can never disagree. Served at /llms.txt and shown in the Machine view.
 */
export function buildLlmsTxt(): string {
  const lines: string[] = [];
  const push = (...l: string[]) => lines.push(...l);

  push(`# ${site.name}`, "", `> ${site.description}`, "", hero.lead, "");
  push(
    `- Location: ${site.location.display}. ${site.reach}.`,
    `- Contact: ${site.email}, ${site.phoneDisplay}`,
    `- Website: ${site.url}`,
    "",
  );

  push(`## ${forward.title}`, "", forward.lead, "");
  for (const stage of forward.stages) {
    push(`### ${stage.n} ${stage.verb}: ${stage.note}`, `Example task: ${stage.task}`);
    for (const line of stage.log) push(`- ${line.who}: ${line.text}`);
    push("");
  }
  push("Principles:");
  for (const p of forward.principles) push(`- ${p.title}: ${p.body}`);
  push("", `${forward.team.title} ${forward.team.body}`);
  for (const practice of forward.team.practices) push(`- ${practice}`);
  push("");

  push(`## Commitments`, "", approach.body, "");
  for (const point of approach.points) push(`- ${point.title}: ${point.body}`);
  push("");

  push(`## Services`, "");
  for (const s of services) {
    push(`### ${s.title}`, `${s.summary} ${s.detail}`, `Includes: ${s.items.join(", ")}.`, "");
  }

  push(`## ${work.title}`, "", work.lead, "");
  for (const group of work.groups) {
    push(`### ${group.label}`);
    for (const item of group.items) {
      const name = "href" in item && item.href ? `[${item.name}](${item.href})` : item.name;
      push(`- ${name} (${item.kind}): ${item.body}`);
    }
    push("");
  }

  push(`## ${process.title}`, "", process.lead, "");
  for (const step of process.steps) push(`- ${step.n} ${step.title} (${step.duration}): ${step.body}`);
  push("");

  push(`## ${stack.title}`, "");
  for (const group of stack.groups) push(`- ${group.label}: ${group.items.join(", ")}`);
  push("");

  push(`## ${faq.title}`, "");
  for (const item of faq.items) push(`### ${item.q}`, item.a, "");

  push(`## Contact`, "", `${contact.title}. Email ${site.email} or use the form at ${site.url}/#contact.`, "");

  return lines.join("\n");
}
