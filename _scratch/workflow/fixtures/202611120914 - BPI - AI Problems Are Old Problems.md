---
status: draft-for-review
---

# AI Problems Are Old Problems
202611120914

---
## Core Idea

The challenges teams face adopting agentic AI — work piling up at approval gates, defects escaping review, delegation without verification — are the same problems software engineering already solved under different names. DevOps solved flow through a value chain, TDD and automated testing solved fast quality feedback, decentralized command solved delegation, and enterprise integration patterns solved routing and failure in distributed systems. The post would argue that "history doesn't repeat, but it rhymes": instead of inventing new AI-era practices, engineers should map each agentic problem to its historical analogue and borrow the proven solution. This reframes AI adoption from a leap into the unknown into a translation exercise.

## Audience
- Software Engineers - practical AI workflows that work - which existing disciplines (TDD, DevOps, EIP) map to which agentic problems
- Team Leads - proven patterns instead of hype - how to apply familiar engineering practices to agent supervision
- Engineering Directors - strategic frame for AI adoption - why AI enablement is an adaptation of known practices, not simply reinvention

## Pitch
![[#Know]]
![[#Feel]]
![[#Do]]

## Prep

### Do
- Recognize that agentic AI problems are likely old problems in new clothes, and start by assuming horses, not zebras
- Look for the shape of the problem: ask "what is the process or system pattern here?" rather than solving only the specific instance
- Map the pattern to existing solutions, approaches, or principles from established disciplines
- Slow down immediate problem-solving to invest a little research time up front ("what problem am I really trying to solve?")
- Keep reading the old books to build awareness of proven patterns, and stay curious
- Still run small experiments, but integrate them with the larger body of human knowledge
- Stay open to the possibility of genuine novelty, but diagnose the most likely common cause first before treating the problem as a zebra
###  Know
- AI adoption re-exposes classic technical problems: as agents do our knowledge work, we are effectively writing software to do today's work. Long-running workflows, system integration, and syncing sources of truth become knowledge-work problems, not just software problems
- Where to find the old knowledge: books like Clean Code, Working Effectively with Legacy Code, and The Pragmatic Programmer
- Problems present as symptoms, not diagnoses: like telling a cold from flu from strep, the first signals (feeling unwell, a bit of fever) are ambiguous. You need a list of diagnostic checks to tell them apart
- A working vocabulary of existing software patterns is the diagnostic toolkit: integration patterns across systems, messaging, ACID/transactions, distributed systems failure modes
### Feel
- Calm, not the onrushing wave of must-keep-up-with-AI
- The recognition that to go further, it is appropriate to go a little slower ("if you want to go fast, go alone; if you want to go far, go together")
- Hopeful curiosity and a willingness to take time to truly, deeply learn
- Confidence that the past's accumulated learning is an asset worth borrowing, not baggage to outrun


## Hemingway'd

## Draft

Work is piling up at your approval gates. Defects are slipping past review because you told the agent "looks good to me" and moved on. Delegation is failing because the agent can't check its own work.

These feel like new problems. They're not.

History doesn't repeat itself, but it rhymes. The challenges we're hitting with AI today are old problems with a new coat of paint. Which means the answers we need can usually be found in the books behind us.

Here's what changed. Agents are taking on knowledge work. That means we're now writing software to do the work we used to do ourselves. Long-running workflows. Integrating systems. Syncing up sources of truth. The problems we solved building software now show up in how we manage our own work. Same problems, new clothes.

The trouble is they arrive as symptoms, not diagnoses. Like telling a cold from the flu, the early signs are vague. Work backs up. Reviews get rubber-stamped. Your instinct is to fix the thing in front of you.

Medicine has a rule for this: when you hear hoofbeats, think horses, not zebras. Check the most likely cause first. Maybe you do have a zebra, a truly novel problem. But you don't find out by building a zebra hospital. You find out by checking for horses.

So before you invent a new practice, ask the systems thinker's question: what in the system made this mistake likely? Find the shape of the problem. Then go see who already solved it:

- Work piling up at a phase gate? DevOps solved flowing value through a chain ([[The Phoenix Project]]).
- Defects escaping review? TDD and automated testing solved fast quality feedback.
- Delegation failing? Leadership solved it: hand over the goal, the boundaries, the freedoms, and a way to verify the result.
- Agents failing mid-workflow, messages lost, work needing to queue? Enterprise Integration Patterns solved routing, retries, and failure in distributed systems.

We don't need to reinvent the wheel. We just need to recognize that we're trying to drive on a road.

This is not a call to stop experimenting. It's a call to experiment while standing on a larger body of human knowledge. It costs a little response time up front. It buys back far more. [[Wiring the Winning Organization]] calls it slowing down to speed up: moving problem solving from fast-twitch reaction to slow-twitch thinking. [[Slow Productivity]] makes the same argument from older ground: draw solutions from time-tested practices and obsess over the quality of the process, not just the output.

The other option is programming by coincidence, borrowed from [[The Pragmatic Programmer]], applied to your process. Change things without understanding why. Then wonder why the fix didn't hold.

Your existing engineering expertise is the secret weapon for taming agentic AI. They never paid us for code. They paid us for behavior. Our job is to work on the system, not in it. And the system has a long memory, if we're willing to read it.

So the next time an "AI problem" lands on your desk, don't ask how to solve it. Ask: what is this, really? And who solved it the first time?

## Simplest ( 4 Sentences )
- P1 - The "AI" problems we're hitting today are actually old problems in new disguises.
- P2 - To identify them, we must become familiar not with their particulars but with their silhouettes.
- P3 - Borrowing from medicine, the right way to diagnose is: "when you hear hoofbeats, think horses, not zebras."
- Conclusion - By slowing down a touch in our diagnostics, we gain the time to learn from the symptoms and match them to known, existing process and system cures.

## Near Match
- None identified among 2025-2026 archives.

---
## References

Idea extracted from [[202611120914-transcript]] from the talk's central thesis that agentic AI challenges are old engineering problems in new paint.

## Reference Material
- [[202611120914-transcript]] - source talk
- [[The Pragmatic Programmer]] - Hunt & Thomas
- Clean Code - Robert C. Martin
- Working Effectively with Legacy Code - Michael Feathers
- Enterprise Integration Patterns - Hohpe & Woolf
- [[Systems Thinking]] - evergreen
- [[202609211309 - TI - Orchestrating Chaos or How I learned to love my Agentic Team]] - published talk
- [[202512021011 - TI - Agentic AI that Lasts aka 10x your Team]] - published talk
- [[Slow Productivity]] - Cal Newport
- [[The Phoenix Project]] - DevOps flow novel
- [[Wiring the Winning Organization]] - slowification/simplification/amplification

## Further Reading
- [The Pragmatic Programmer: Your Journey To Mastery, 20th Anniversary Edition](https://www.amazon.com/Pragmatic-Programmer-journey-mastery-Anniversary/dp/0135957052)
- [Clean Code: A Handbook of Agile Software Craftsmanship](https://www.amazon.com/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882)
- [Working Effectively with Legacy Code](https://www.amazon.com/Working-Effectively-Legacy-Michael-Feathers/dp/0131177052)
- [Enterprise Integration Patterns: Designing, Building, and Deploying Messaging Solutions](https://www.amazon.com/Enterprise-Integration-Patterns-Designing-Deploying/dp/0321200683)
- [Slow Productivity: The Lost Art of Accomplishment Without Burnout](https://www.amazon.com/Slow-Productivity-Accomplishment-Without-Burnout/dp/0593544854)
- [The Phoenix Project: A Novel About IT, DevOps, and Helping Your Business Win](https://www.amazon.com/Phoenix-Project-bestselling-author-Unicorn/dp/1950508943)
- [Wiring the Winning Organization: Liberating Our Collective Greatness through Slowification, Simplification, and Amplification](https://www.amazon.com/Wiring-Winning-Organization-Slowification-Simplification/dp/1950508420)
- [Thinking, Fast and Slow](https://www.amazon.com/Thinking-Fast-Slow-Daniel-Kahneman/dp/0374533555)

## Links
