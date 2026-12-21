---
title: AI Adoption Looks Like Risk
categories:
  - Software
tags:
  - ai
  - transformation
  - process
date: 2027-02-16 09:30:00
photos:
  - img/post_img/man_think_ai.jpg
description: Over the last year, I have been training teams to integrate AI into their delivery lifecycle.
---

~760 Words | ~4min Read

Over the last year, I have been training teams to integrate AI into their delivery lifecycle. Their leaders keep asking me the same question: how do I know my team is adopting AI effectively? And how do I know we're going the right direction?

Deming warned us about this moment. "People with targets, and jobs dependent upon meeting them, will probably meet the targets, even if they have to destroy the enterprise to do it." If we hand anyone any single number and they will optimize for the number, not the success. So before we talk about which number to give them, we should ask what the number is supposed to reveal.

I've seen a pattern in the teams I've trained. It rhymes with every work evolution I have lived through too. The first effect is rarely a clean productivity spike. All of the initial AI stuff we are doing is going to show up as risk, not as productivity. At least, not at first. AI adoption reshuffles how work gets done, who does it, and how fast it moves. That disruption lands in your delivery system as variance. Variance in the delivery, quality and other aspects.

If your metrics only answer "how much did we ship," you are watching the lagging indicators. Velocity still matters. Throughput still matters. But treat them as outcomes to be improved through the use of AI, not as proof of adoption. The proof shows up somewhere else first. Watch the variability of your completion dates. You'll see the cone of uncertainty go from small-ish to gi-freakin-enormous. Watch that sudden spike in bugs and recognize it for what it is! Both are lagging indicators of problems with delivery. That is, the are realized-risk. Our key question is whether you can see that risk before it becomes a production fire.

The good news is that these are old problems in disguise. We have watched systems absorb disruption before. And we learned from the people who watched those systems before us. The guidance already exists:

- **Make Work Visible.** If there's work not in the tracker, no metric built on the tracker can be trusted. Get a sense of the percent of all work the team does shows up in backlog actually reflects. Then work to get the hidden work into the backlog too.
    
- **The DevOps metrics.** Deploy frequency, change failure rate, lead time, mean time to recover. They already encode the lesson that speed and stability are not tradeoffs. The variance in these metrics is where AI disruption will surface first.
    
- **Statistical thinking.** Distinguish common-cause from special-cause variation. Get the process under statistical control, then shrink the variance. Track it at the frequency the work actually changes, not "once a ...".
    
- **Cost per delivered element.** Consider Dollars-per-story-per-month. One metric for human time and token spend together. Track the mix, because a shift toward tokens is an early honest signal of real adoption.
    
- **Goldratt's criteria.** Each measure should inspire obvious corrective action. The set must be few enough to understand. And the set must be all-encompassing. If your metric fails those tests, pick a different one. Standard Scorecard approach, right?
    

When the real numbers do not exist yet, borrow a posture from sales. The estimate only has to be defensible, not perfect. Take an average salary, divide by 48 or 50 weeks, divide by 40 hours, note the assumption down, and revisit it in a quarter. An assumption you documented and revisit beats a prediction you make once. You can even bootstrap the tracking itself with AI, which is a fitting way to start.

If you lead a team through this, your job is not to produce the one number. Your job is to build the dashboard that tells a defensible, winning story. Show delivery annotated with the events that disrupted it. Show variance tracked closely enough to steer by, and cost visible in real dollars. Throw in a burn-up chart with org changes marked on it. Such a dashboard will show more about AI impact than any percentage ever will.

Metrics are corrective lenses, not speedometers. So the question is not "what number proves AI is working?" The question is: what do you need your team to focus on right now, and does the lens you're holding actually focus on it?

For the paired thinking behind this, see [Metrics in Tension](Metrics%20in%20Tension), [DevOps Metrics](DevOps%20Metrics), and [Metrics](Metrics). Deming's own treatment of variation and statistical control lives in [The New Economics](The%20New%20Economics), and [Sooner Safer Happier](Sooner%20Safer%20Happier) makes the broader case for better outcomes over busier activity.
