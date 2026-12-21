---
title: AI Problems Are Old Problems
categories:
  - Software
tags:
  - ai
  - process
  - organizations
date: 2027-02-02 09:30:00
photos:
  - img/post_img/bookshelf.jpg
description: The Slop-pocalypse looks surprising mundane.
further_reading:
  - title: "The Pragmatic Programmer: Your Journey To Mastery, 20th Anniversary Edition (2nd Edition)"
    url: "https://www.amazon.com/dp/0135957052/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/Pragmatic-Programmer-journey-mastery-Anniversary/dp/0135957052"
    affiliate: true
    cover: "the-pragmatic-programmer.jpg"
  - title: "Enterprise Integration Patterns: Designing, Building, and Deploying Messaging Solutions"
    url: "https://www.amazon.com/dp/B00I6YC4E2/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/dp/B00I6YC4E2"
    affiliate: true
  - title: "The Phoenix Project: A Novel About IT, DevOps, and Helping Your Business Win"
    url: "https://www.amazon.com/dp/1942788290/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/Phoenix-Project-DevOps-Helping-Business/dp/1942788290"
    affiliate: true
    cover: "the-phoenix-project.jpg"
  - title: "Wiring the Winning Organization: Liberating Our Collective Greatness through Slowification, Simplification, and Amplification"
    url: "https://www.amazon.com/dp/1950508420/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/Wiring-Winning-Organization-Slowification-Simplification/dp/1950508420"
    affiliate: true
    cover: "wiring-the-winning-organization.jpg"
  - title: "Slow Productivity: The Lost Art of Accomplishment Without Burnout"
    url: "https://www.amazon.com/dp/0593544854/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/Slow-Productivity-Accomplishment-Without-Burnout/dp/0593544854"
    affiliate: true
    cover: "slow-productivity.jpg"
---

~820 Words | ~4min Read

The Slop-pocalypse looks surprising mundane. Work is piling up at your approval gates. Defects are slipping past review. The reviewer says "looks good to me" because there's too much to read and nothing to check it against.

These feel like new problems. They're not.

History doesn't repeat itself, but it rhymes. What we're hitting with AI today are old problems in new paint. Which means most of the answers are already sitting in the books behind us.

Let me scope that. AI does change something. Ten times the development output is a real shift in constraints, and it [moved the bottleneck to our existing gates](/blog/bureaucracy-as-the-new-bottleneck/). The shape of that bottleneck is old: a flow and throughput mismatch. And yes, AI calls for [new ways of working](/blog/what-developers-get-paid-for/). You just build those ways from known practice.

Here's what changed. Agents are taking on knowledge work, so we're writing software to do the work we used to do by hand. That work runs long, crosses systems, and has to keep its sources of truth in sync. Each of those are software engineering problems. But the cause isn't technical. It's [organizational](/blog/thousand-dollar-bottleneck/): we built our approval processes for the old pace of delivery. So the software problems now show up in how we run our own work.

The catch is that they arrive as symptoms, not diagnoses. Just like how a cold and the flu feel the similar on day one. Work backs up. Reviews get rubber-stamped. Your instinct is to fix the thing in front of you, or blame the person in front of it. But a bad process beats a good person every time. Rubber-stamping is what a system produces when review load outgrows capacity.

Medical Diagnostics has a rule for this: "when you hear hoof-beats, think horses, not zebras". In plain language: Check the most likely cause first. Maybe you do have a zebra, some truly new problem. You don't find out by building a zebra hospital. You find out by ruling out horses first.

Some failure mechanics are AI-specific. Context poisoning is one: once an agent makes a mistake, the error is baked into the conversation ([Fix the Prompt](/blog/fix-the-prompt/)). But the response is old discipline: Find the root cause, roll back, start clean.

So before you invent a new practice, ask the systems thinker's question: what in the system made this mistake likely? That gives you the shape of the problem. Then go find who may have already solved it:

- Work piling up at a phase gate? DevOps, and Scrum solved flowing value through a sequence. Limit work in progress, find the constraint, remove handoffs. Often the gates themselves were [built for a slower era](/blog/process-gates-as-scar-tissue/).
    
- Defects escaping review? A late, vague "looks good to me" isn't a feedback loop. TDD and automated testing solved fast quality feedback. Make the check automated and immediate, so the agent can [validate its own work](/blog/self-validating-ai-workflows/). And if reviewers can only wave things through, ask whether anyone ever [defined "done"](/blog/define-done-before-you-build-a-task-agent/) or ["good"](/blog/translation-is-your-job/).
    
- Agentic Tasks failing? Leaders solved it with Delegation. Hand over the goal, the boundaries, the freedoms, and a way to verify the result. One catch: leadership delegation assumes the delegate already knows the domain. An agent doesn't. So you have to [supply the context](/blog/not-translators-anymore/) too.
    
- Agents dying mid-workflow, messages lost, or work stuck in a queue? Enterprise Integration Patterns solved routing, retries, and failure in distributed systems.
    

None of this says human approval is the problem. Checkpoints with a [clear purpose and criteria are good practice](/blog/developer-as-team-lead/). Unstructured ones, and gates that queue, are what fail.

No, this isn't a call to stop experimenting. Keep running small experiments, each with a clear definition of done, on top of what we already know. Reuse the principles: flow, fast feedback, delegation, and failure handling. Audit your inherited artifacts: the gates and rules built when development was slow and expensive.

It costs a little time up front and buys back far more. [Wiring the Winning Organization](Wiring%20the%20Winning%20Organization) calls it slowing down to speed up. You move problem solving from fast-twitch reaction to slow-twitch thinking. [Slow Productivity](Slow%20Productivity) argues the same from older ground. Draw on time-tested practice, and care about the quality of the process, not just the output.

The alternative is what [The Pragmatic Programmer](The%20Pragmatic%20Programmer) calls programming by coincidence, applied to your process. You change things without knowing why they work, then wonder why the fix didn't hold. A bold reset can still be the right experiment. Like [stripping the process back to your hotfix path](/blog/process-gates-as-scar-tissue/) and adding gates only when they earn their place. It works when you know what each gate was for.

Your engineering experience is the best tool you have for taming agentic AI. They never paid us for code. They paid us for new business verbs. Our job is to work on the system, not in it! These human systems have a long memory if we're willing to read it.
