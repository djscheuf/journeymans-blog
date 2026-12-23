---
title: AI Speed Breaks Slow Thinking
categories:
  - Engineering
tags:
  - ai
  - decision-making
  - process
date: 2027-03-02 09:30:00
photos:
  - img/post_img/man_think_ai.jpg
description: In one of my recent talks, I described the moment my agents turned on me.
further_reading:
  - title: "Thinking, Fast and Slow"
    url: "https://www.amazon.com/dp/0374533555/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/Thinking-Fast-Slow-Daniel-Kahneman/dp/0374533555"
    affiliate: true
    cover: "thinking-fast-and-slow.jpg"
  - title: "The Design of Everyday Things: Revised and Expanded Edition"
    url: "https://www.amazon.com/dp/0465050654/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/Design-Everyday-Things-Revised-Expanded/dp/0465050654"
    affiliate: true
    cover: "the-design-of-everyday.jpg"
  - title: "The Checklist Manifesto: How to Get Things Right"
    url: "https://www.amazon.com/dp/0143068652/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/Checklist-Manifesto-How-Things-Right/dp/0143068652"
    affiliate: true
    cover: "the-checklist-manifesto.jpg"
---

~900 Words | ~5min Read

In one of my recent talks, I described the moment my agents turned on me. Frontend agent, backend agent, security reviewers were all humming along. Then I took a meeting with my product owner. Ding. An agent needs your input. Ding... Ding... Ding... Soon I was approving reviews on the side and losing the thread of the conversation. The odds that any of those reviews were more than "looks good to me" approached zero.

Why does that happen? Why did the review quality 'approach zero'? Our minds are labor-saving machines. Ask how the last six months went and you won't replay six months. You'll gut-check last week or two. We swap the hard question for an easy one. That's Kahneman's System 1 and System 2 from Thinking, Fast and Slow. System 1 is fast and shallow. System 2 is slow and careful, and it costs a lot. It can't run all day.

Now here's the rub. AI makes a lot of output, fast. Without careful design, every piece lands on a human who has to decide. Machine output demands decisions at machine speed. Each request nudges you out of System 2 and into "looks good, move on" territory. That isn't the future anyone wants from AI. Thankfully, We don't have to accept it.

A word on scope. Slow approvals are a real problem too. I've written about [approval processes](https://daniel.scheufler.tech/blog/thousand-dollar-bottleneck/) and [bureaucracy](https://daniel.scheufler.tech/blog/bureaucracy-as-the-new-bottleneck/) for a slower age separately. That is an organization problem. This post is about the person at the gate. What happens to one reviewer's judgment when work lands faster than they can think? The fix for slow approvals is not [faster human decisions](https://daniel.scheufler.tech/blog/speed-leadership-issue/). I mentioned before that fixing one bottleneck moves the constraint. AI sped up the building, so the constraint moved to human judgment. Speed has to come from reshaping the work, not from hurrying the reviewer.

Think of judgment as a battery. Kahneman cites judges whose favorable rulings fall during the course of their work. They might fall from about 65% favorable judgements to nearly zero over a session. Then after a break, they snap back to favorable judgements! If that's happening with highly trained justices, what happens to use regular folk!? Think back to my example. I was bouncing between three agents, each in a different context, each wanting an answer. I built workflows that drain the battery in spades. Worse, working memory holds about four (5+/- 2) things at once. A 300-file PR can spend all of it figuring out what changed, with nothing left for judging whether it's right.

To be fair, many agents isn't the culprit. Neither are frequent checkpoints. I've built [small cycles that check in frequently](https://daniel.scheufler.tech/blog/developer-as-team-lead/). And I've spun up [multiple work-trees for parallel development](https://daniel.scheufler.tech/blog/worktrees-for-parallel-development/). Both work, because I did the design up front. I review one thing at a time, and the agents test their own work. What broke me in the story was over-sized approval requests from several contexts at once. Which you get if every agent routes to the same tired person.

We say "put a human in the loop." But a human in the loop is a component with limits. Don't design as if there were none! The good news is we already own the tools to fix this. They still work for a simple reason: the constraint hasn't changed. The cost of writing code changed. Human cognition didn't. Consider these techniques from some other domains:

- **Checklists.** Past-you decides what to check and in what order. Then future-you doesn't re-decide under pressure ([Power of Checklists](Power%20of%20Checklists)).
    
- **Point-and-call.** Japanese rail operators turned a complex checklist into a human-sized job. Watch the machine, Catch what's off-spec. That's what code review is for. Size the work so nothing bigger than a person can verify ever reaches the gate.
    
- **Self-validating workflows.** Let agents get fast feedback at their speed. Have the machines catch the mechanical errors before anything reaches you. The human gate focuses on judgment. ([Self-Validating AI Workflows](https://daniel.scheufler.tech/blog/self-validating-ai-workflows/)).
    

None of this means more gates. Only add a gate back only when there's obvious value gain. A human gate that protects review quality passes that test. The more gates you skip, the more load the remaining ones carry. So it is a constant balance.

Nor am I arguing for forcing humans back in as a compliance control. Instead design systems to [exercise control at the just-in-time granular level](https://daniel.scheufler.tech/blog/continuous-compliance-with-ai/)! Ration the friction. Approval steps belong on the [few high-impact actions you can't undo](https://daniel.scheufler.tech/blog/identifying-irreversible-operations/).

Toyota take the approach of 'automation with a human touch'. Machines do the machine work. But you build process around the people inside it. Then the 'automation with a human touch' to get greater results than either could individually. That holds only when the process fits the human inside. Otherwise the machine sets the pace and the human clicks approve. Review capacity is one more limit on how much leverage one person can absorb.

The human in the loop is an interface, and it deserves the same design discipline we give any other. That means designing the whole delivery process, not just the app. What gets shown? when? in what order? and in what size pieces?

So what does that look like on Monday? Pick one review gate on your team. How much lands on it at once? Has automation already reduced the load? Could a tired person check what's left? If not, that's your first fix.
