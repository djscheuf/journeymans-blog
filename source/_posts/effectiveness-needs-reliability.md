---
title: Effectiveness Needs Reliability
categories:
  - Leadership
tags:
  - effectiveness
  - trust
  - culture
date: 2027-01-19 09:30:00
photos:
  - img/post_img/metric-tension.png
description: Back in the 1980s, Goldratt told manufacturers to measure themselves with just two numbers.
further_reading:
  - title: "The Goal: A Process of Ongoing Improvement (40th Anniversary Edition)"
    url: "https://www.amazon.com/dp/0884271951/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/Goal-Process-Ongoing-Improvement/dp/0884271951"
    affiliate: true
    cover: "the-goal.jpg"
  - title: "Accelerate: The Science of Lean Software and DevOps: Building and Scaling High Performing Technology Organizations"
    url: "https://www.amazon.com/dp/1942788339/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/Accelerate-Software-Performing-Technology-Organizations/dp/1942788339"
    affiliate: true
    cover: "accelerate.jpg"
  - title: "Out of the Crisis, reissue (MIT Press)"
    url: "https://www.amazon.com/dp/0262535947/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/Out-Crisis-Press-Edwards-Deming/dp/0262535947"
    affiliate: true
    cover: "out-of-the-crisis.jpg"
---

~900 Words | ~4min Read

Back in the 1980s, Goldratt told manufacturers to measure themselves with just two numbers. These were Inventory-Dollar-Days and Throughput-Dollar-Days. The first tracked the work you should not be doing. Inventory is frozen capital. You can run every machine flat out for days and still produce no new value. The second tracked the work you should be doing. One asked how much you were doing that you shouldn't. The other asked how much of what you should be doing, you actually did.

Software borrowed the same instinct. DevOps metrics come in pairs too. Deployment frequency sits next to change failure rate. Lead time sits next to mean time to recover. Ship garbage to boost your deploys, and change failure rate gives you away. Skip tests to cut lead time, and recovery takes hours. We measure the system, not the spike in the delivery curve.

We've got solid metrics for software teams, like Flow Time and Flow Load. But then we get to individuals, and we drop the pairs. We count lines of code or closed tickets. Are you producing a lot? Are you producing constantly? Easy numbers. But also Wrong numbers, especially now!

A metric is more than a speedometer. A speedometer at least tells you how to adjust. Before that, a metric decides what you notice. It is a lens. Goldratt wanted metrics that prompt obvious corrective action, and few enough to understand. Borrow someone else's metric and you wear their prescription glasses. The world looks a little off, and you miss what matters. Both jobs count. I covered the obvious corrective measure in [Define Your Metric Responses](https://daniel.scheufler.tech/blog/define-your-metric-responses/). So let's focus on ... well, focus.

If we focus cheifly on output in something like Lines of Code, it's like covering one eye. AI only makes this worse. It can write huge amounts of code, fast. Measure raw delivery and you get raw delivery, faster. That is not an AI problem. It is a measurement problem. Volume is cheap. But Value is still hard! Volume != Value != Effectiveness.

Goldratt chose his metrics to both encourage right behavior, and discourage bad behavior. But critically these were not just behaviors for the individual machine. It was for the WHOLE plant! You could measure each station on Inventory and Throughput. Then EACH machine could independently choose the RIGHT next action for the plant. When inventory starts going us, it is suboptimal to keep pushing throughput higher. Even if the machine has capacity.

The same pattern applies to developers as we re-tool out process with AI. If we can't measure effectiveness and reliability, the fault is in the organization, not the developer. We must fix the measurement before the team can make performance decisions.

So what pattern fits an individual? Effectiveness and reliability. Effectiveness asks if you are doing the right things today. Reliability asks if we can trust you to keep doing them. Each keeps the other honest. Chase output alone and you can game it with junk. Chase reliability alone and you can hide by doing nothing. Pairing won't end gaming on it's own. But it will make gaming cost more.

Every performance decision today is a bet on future behavior. We can't make it a certainty. But we can make it rational! And the bet gets safer when someone has a record of doing the right things again and again. When a person keeps delivering what they said they would, you trust them with the next project. Effectiveness without reliability is a just lucky streak. So while Effectiveness is _Obvious to measure._ Reliability gives us the critical context.

Let me declare one assumption, before recommendations. This pattern assumes you track your work and run a consistent process. Cycle time means nothing when you can't see what is in progress. In [Evolutionary Stages of Metrics](https://daniel.scheufler.tech/blog/evolutionary-stages-of-metrics/), I argued that teams grow through stages of measurement, and you can't skip them. What is right depends on where your team stands. If you aren't at flow yet, build that foundation first.

Once you are, here is a pattern to try for developers:

- **Effectiveness:** tickets closed last period, AND your average cycle time over the last 3 periods
    
- **Reliability:** variance in cycle time/tickets closed over the last three periods, AND your committed-to-completed ratio over the same span.
    

Read reliability over steady-state work. Someone changing how they work will see variance rise and commitments slip. That is the price of learning, not a flaw in the person. Leave sanctioned experiments out of the window, or read the trend instead of the number. See [Green Zones Enable Experimentation](https://daniel.scheufler.tech/blog/green-zones-enable-experimentation/) for how.

These are not prescriptions. They are examples of a pattern. If they don't fit, use the pattern and build your own. Then tell your team what you measure and why.

Don't turn the pair into a pass-fail test. Deming warned that people with targets will meet them, even if they destroy the enterprise to do it. A target turns a lens into a weapon. Use the pair to start a conversation about what is working and what to change. The metrics you choose shape the culture you get. They tell everyone what matters more than any poster or all-hands ever will.

AI will not wait for us to fix this. But it can help you start capturing it. What are you measuring? And what conversation will it start with your team?
