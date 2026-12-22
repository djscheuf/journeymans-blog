---
title: Three Types of AI Work
categories:
  - Software
tags:
  - ai
  - delegation
  - decision-making
date: 2026-05-21 09:30:00
photos:
  - img/post_img/thinker.png
description: AI is a tool-maker's tool.
further_reading:
  - title: "Measure What Matters: How Google, Bono, and the Gates Foundation Rock the World with OKRs"
    url: "https://www.amazon.com/dp/0525536221/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/Measure-What-Matters-Google-Foundation/dp/0525536221"
    affiliate: true
    cover: "measure-what-matters.jpg"
  - title: "Cynefin - Weaving Sense-Making into the Fabric of Our World"
    url: "https://www.amazon.com/dp/1735379921/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/Cynefin-Weaving-Sense-Making-Fabric-World/dp/1735379921"
    affiliate: true
    cover: "cynefin-weaving-sense-making.jpg"
---

~640 Words | ~3min Read

AI is a tool-maker's tool. So what's the best way to use it without burning tokens on the wrong problems?

Start here: [AI automates tasks, not whole jobs](https://daniel.scheufler.tech/blog/ai-replaces-tasks-not-jobs/). That creates the next problem. Which tasks do you hand off, and which ones keep you in the driver's seat? Get this wrong and you either over-engineer simple work or under-control risky work.

Different situations need different approaches. The [Cynefin framework](https://en.wikipedia.org/wiki/Cynefin_framework) has been saying so for a couple of decades. And what looks like one task is usually a handful of steps, each with its own character. Breaking the work apart is the hard part. Most of us see our work as one big block, and we skip the exceptions, the decision criteria, and the handoffs. Do that first. Then you can see which pattern each piece fits.

Here's the rule of thumb. Map each piece to Simple, Complicated, or Complex on Cynefin. That tells you how well you understand the work, and so how much control you keep. It also tells you your approach.

Cynefin is the first sort function. The second sort function asks what each step does. Is the task [transformation, math, or judgment](https://daniel.scheufler.tech/blog/ai-workflow-decomposition-pattern/)? Cynefin picks the approach. That second test picks the right tool. A simple step is often math, so a script handles it. A transformation step may sit inside a complicated flow.

**Automate the simple.** Can you say, "these are the steps, every single time"? Then script it. The inputs, outputs, and logic are clear, so a computer can make the decisions. Have AI write the script, then let the script run. Here "automate" means scripting fully specified steps. It doesn't mean replacing people. That's the story I argued against in [this post](https://daniel.scheufler.tech/blog/ai-automate-to-augment/). Treat the three patterns as a spectrum of control, not a ranking.

**Augment the complicated.** This work is fairly regular, but it takes synthesis or judgment. Here AI assists the practice you already have. Send as many steps as you can to plain automation. Use agentic reasoning only where you must. You keep the judgment that sets direction: what to measure, what "good" means, where the trust line sits. AI takes the synthesis steps inside that frame. Your time goes to the highest-value part. Think of it as a deterministic workflow with agentic steps.

**Adapt around the complex.** Some work is irregular. You discover the right answer as you go, because nobody knew it ahead of time. That work stays human-owned. We don't understand this kind of problem well enough to describe it in full, so we can't script it. The work as a whole has no finish line up front. But each job you hand to AI inside that loop is a bounded task. Each task [gets a definition of done first](https://daniel.scheufler.tech/blog/define-done-before-you-build-a-task-agent/). A bounded job can be small, like a power tool. It can also be big, like [agents building a feature you designed](https://daniel.scheufler.tech/blog/developer-as-team-lead/). Either way, you keep the design and the direction. So reorganize around the work to free up your time.

There is one catch. Prompting AI is delegation. The prerequisites are the same for a person and for a model: a shared view of what matters, and how you will measure it. How you give the instructions is not the same. AI needs one clear explanation and one proper example, not [the several a junior engineer might need](https://daniel.scheufler.tech/blog/sharpening-the-agent-axe/).

This is a quick-and-dirty map, not a perfect sort. You don't need to memorize anything. You likely have the instinct to tell routine work from irregular work. The harder skill is breaking a task into its real steps. So pick one task on your plate this week and list those steps. Which pattern does each one fit?AI is a tool-maker's tool. So what's the best way to use it without burning tokens on the wrong problems?
