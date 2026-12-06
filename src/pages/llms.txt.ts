import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { ui, BOOKING_URL, LINKEDIN_URL, GITHUB_URL, GUILD_URL } from '../i18n/ui';

// llms.txt (https://llmstxt.org): a plain summary of the site for AI answer engines.
export const GET: APIRoute = async () => {
  const t = ui.en;
  const posts = (await getCollection('blog', (p) => !p.data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const postUrl = (p: (typeof posts)[number]) =>
    `https://hamzax.com${p.data.lang === 'ar' ? '/ar' : ''}/blog/${p.id.replace(/^(en|ar)\//, '')}/`;

  const body = `# ${t.name} (${ui.ar.name})

> ${t.metaDescription}

${t.about.p1}

${t.about.p2}

## Key facts
- Role: ${t.title}
- Location: Amman, Jordan (UTC+3); works remotely
- Experience: ${t.subline}
- Languages: English, Arabic
- Open-source: Laravel Guild — ${t.now.guildDesc} (${GUILD_URL})
- Available for: ${t.work.services.map((s) => s.t).join('; ')}
- Engagement: ${t.work.how}

## Pages
- [Home](https://hamzax.com/): bio, contact links, current work
- [Work with me](https://hamzax.com/work/): services, how engagements work, FAQ
- [Resume](https://hamzax.com/resume/): experience, skills, education
- [Blog](https://hamzax.com/blog/): writing on AI products, Laravel, and Arabic-first software
- [Arabic version](https://hamzax.com/ar/): the full site in Arabic

## Experience
${t.resume.jobs.map((j) => `- ${j.when}: ${j.role}, ${j.org}. ${j.d}`).join('\n')}

## FAQ
${t.work.faq.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## Blog posts
${posts.map((p) => `- [${p.data.title}](${postUrl(p)}) (${p.data.lang}): ${p.data.description}`).join('\n')}

## Contact
- Book a call: ${BOOKING_URL}
- LinkedIn: ${LINKEDIN_URL}
- GitHub: ${GITHUB_URL}
- Email and WhatsApp: https://hamzax.com/work/
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
