---
title: Capturing Opinions and Judgment
categories:
  - Engineering
tags:
  - ai
  - delegation
  - decision-making
date: 2026-12-23 09:30:00
photos:
  - img/post_img/knowledge_base.jpg
description: Someone asked me recently, "How do you capture your opinions and judgment?" They meant it for AI workflows.
---

~790 Words | ~4min Read

Someone asked me recently, "How do you capture your opinions and judgment?" They meant it for AI workflows. But my answer started long before agents.

Years ago I wrote down a process called Design Sessions for my teams. Before anyone wrote code, the DevLead, the SDET, and the developer sat down and captured test cases, interfaces, and API contracts. We pulled the judgment of the most senior people out of their heads while the code did not exist yet. My design skill does the same thing for an agent. I carried the judgment forward, not yesterday's approach. I kept the Design Sessions mechanics because they still earn their place. But more important is that some of my judgment never made it into a skill or a prompt. It lives in the process itself!

Now, an agent only knows what you tell it. So the real question is how you delegate, and that depends on where the knowledge sits. For me there are three buckets.

The first bucket is what you are expert in. Here you want your own opinions, pulled out of your head or out of your work. Start with your own team's best thinking, like [Design Buddy for Better Code](https://daniel.scheufler.tech/blog/design-buddy-for-better-code/). Your Old notes are gold. A decade ago I wrote down my thinking on [code being read more often than it is written](202005161154%20Repost%20Code%20is%20read%20more%20often%20than%20it%20is%20written), and later gave a [talk](https://www.youtube.com/watch?v=nvNPvOIM5Lo&list=PL2I3mxniQ45SNCUKKM1_PrG84aY3eEm7H&index=27) on it. Those notes now carry real weight. When my agent writes code, those notes define what "written well" means.

No pile of notes? Don't ask the AI to "write my opinions on X." Have it interview you! Let it ask follow-ups until the judgment comes out. Or point it at your codebase and [extract the patterns you already use](https://github.com/djscheuf/agentic-dev-ecosystem-template/blob/main/.agents/skills/explore-codebase/SKILL.md). Either way, raw capture is only half the job. Now you have to turn the notes into when, where, and how the agent applies them, like this [design skill](https://github.com/djscheuf/agentic-dev-ecosystem-template/blob/main/.agents/skills/design-story-implementation/SKILL.md).

The second bucket is what you are good at, but not a master of. Here you borrow a trusted expert's judgment and merge it with yours. For code review, I pointed the AI at [posts](https://lassala.net/2026/01/26/code-reviews-werent-meant-to-be-about-formatting/) [from](https://lassala.net/2025/09/15/code-review-do-no-harm-do-good/) someone whose reviews I trust. It pulled out his principles. I combined them with my notes and built a [code review skill](https://github.com/djscheuf/agentic-dev-ecosystem-template/blob/main/.agents/skills/code-review/SKILL.md). Then I edited it, changed the format, and re-ranked what I disagreed with. That last step matters. The expert sets the tone. You decide what ships.

The third bucket is what you know nothing about. For me, that is UX. My interfaces look like industrial control panels, and I can't tell a good layout from a merely tidy one. So I take a handoff. That does not skip the job of defining "good," that [still has to stay with an expert](https://daniel.scheufler.tech/blog/translation-is-your-job/). Instead, the approach meets that need another way. I pick the specialist skill. For example, I trust the [impeccable](https://impeccable.style/) skill, which some trusted peers found. Impeccable walks me through what the product should do. It offers me some options, and shows me the design. I choose among the options. And it beats my own ability by a wide margin!

Then I judge the output, but only on fit. Does the design do what the product needs? I can't judge UX craft, and I accept that risk. This handoff is safe because the output is visible and the source is curated. Put another way, I trust the people who found and used it first. And I can tell when it does better than I could. Where harm hides in knock-on effects, I would [write some evaluation questions first.](https://daniel.scheufler.tech/blog/evaluating-ai-suggested-designs/) A non-specialist can't spot a confident wrong answer alone. I don't pretend I've replaced a designer.

Now when I know the source but not the field, like [accessibility](https://www.w3.org/WAI/standards-guidelines/), I take a different approach. I build a knowledge skill from the standards. Then I explicitly tell my agent to leverage that 'knowledge'. I make both the use and the knowledge part of design, not an afterthought in implementation.

Two cautions apply to every bucket. Be explicit. The agent doesn't translate pronouns like (it, that, and those) well. "You know, like that" means nothing to an agent on it's own. You have to translate how the thing looks in your head. It needs to be words someone can use when you are not in the room. Think 'ratchet' when you follow this judgement-extraction process. Each time you catch yourself repeating an instruction, capture it. Next session, you start a step ahead.

Now your ratchet can also [reproduce organizational scar tissue](https://daniel.scheufler.tech/blog/process-gates-as-scar-tissue/).The difference is that captured skills are yours to edit and use. So review them from time to time, and cut what no longer earns its place. And don't be afraid to change the process when it no longer earns it's keep.
