---
title: Evaluating AI-Suggested Designs
categories:
  - Software
tags:
  - ai
  - decision-making
  - design
date: 2026-12-08 09:30:00
photos:
  - img/post_img/thinker.png
description: "My mother's WordPress site sent her a warning: 100% CPU, for hours, day and night."
further_reading:
  - title: "The Effective Executive: The Definitive Guide to Getting the Right Things Done"
    url: "https://www.amazon.com/dp/0060833459/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/Effective-Executive-Definitive-Harperbusiness-Essentials/dp/0060833459"
    affiliate: true
    cover: "the-effective-executive.jpg"
---

~740 Words | ~4min Read

My mother's WordPress site sent her a warning: 100% CPU, for hours, day and night. The bots were not attacking. They were crawling, happily, through every combination of nested, paginated query loops on a page she had built but never published.

She did nothing reckless. She asked an AI agent how to build a page, and it gave her a plausible design. It just never told her what that design would invite.

I could have taught her better prompts. I didn't. Her request was reasonable. The gap was in what came back. [Clear intent is the first skill.](https://daniel.scheufler.tech/blog/ai-as-adapter/). It got her a plausible design. Evaluating that design is the second skill, and she had no way to do it. There is very little chance she could tell whether the AI was bluffing with techno jargon. I hear the words of Peter Drucker in the Effective Executive again. Drucker's point, in my words: [it is lunacy to expect laymen to build specialist-level understanding in every domain they touch](https://daniel.scheufler.tech/blog/translation-is-your-job/)).

If you can diagnose a prompt, [Fix the Prompt](https://daniel.scheufler.tech/blog/fix-the-prompt/) still applies. For someone who can't, better prompting is the wrong first investment. So my job was not to make her a better prompter. It was to give her a way to evaluate whatever the agent suggests.

Here is the process. It is specific to web design, so bear with me. Once an agent gives you a design, ask three follow-up questions.

1. Who uses this page, and what is their flow?

2. How will it affect my traffic, including how bots crawl it?

3. How does it map to my site's design language?

Think of them as a rubric you write, not one the agent writes. They are a short definition of "good" for a design suggestion. The agent can help you answer them. But the agent does not get to [set the criteria](https://daniel.scheufler.tech/blog/self-validating-ai-workflows/). Each one catches a different risk: a page that fails its users, a page that invites problems like ours, and a page that fights the rest of your site.

Now generalize it. When an AI says "do this," ask how that solution will engage with everything around it. What are the knock-on impacts? What does it touch, invite, or make possible that you never asked for?

Two cautions. First, keep the ideation open while you are still choosing. Tell the agent who the page is for and what good looks like. Don't prescribe the solution. The more opinions you bake into the prompt, the more you box in the suggestions. Once you pick a direction, [constrain it](https://daniel.scheufler.tech/blog/rocc-it-leverage-ai/)). Oh! And [define done before you build anything!](https://daniel.scheufler.tech/blog/define-done-before-you-build-a-task-agent/).

Second, asking the agent is not verification. Its answers may change your design, and that is useful, but you still need to test the result yourself. I have trusted an agent in a field I don't know. [It worked for audio engineering](https://daniel.scheufler.tech/blog/ai-as-my-audio-engineer/). Two things made that safe: I could judge the result by ear, and I handed it curated sources. She created the page with only some checks. But she didn't know to test for crawlers. The harm hid in the knock-on effects. You can build enough chops to notice when something smells wrong, and then learn how to check the smell.

If a question exposes a real flaw, don't coach the agent through a patch in the same conversation. Write the lesson down, start a fresh session, and put the lesson in the prompt. That is ['Fix the Prompt'](https://daniel.scheufler.tech/blog/fix-the-prompt/) again.

The lesson goes in a logbook. When you solve a kind of problem on your site, write down what it was, how you solved it, and why. Six to twelve sentences is enough. Yes, it feels like overhead. But it is also context for the agent on how your site already works. And let's you start work from a better position each time! If you work agentically, have the agent take the notes. If not, jot them yourself.

Notice what she delegated. She handed off the tech-solution ideation, not the thinking. She needs a menu to pick from, and the choice stays with her. Once you know the right questions, you can ask the agent to sharpen your judgment. Like "how might a crawler crawl a page like this?" Just write your own ideas down first! The human stays in charge.

You don't need to out-tech the AI. You need a process. And the right questions to ask.
