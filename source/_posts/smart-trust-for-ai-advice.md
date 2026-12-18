---
title: Smart Trust for AI Advice
categories:
  - Software
tags:
  - ai
  - trust
  - decision-making
date: 2026-12-08 09:30:00
photos:
  - img/post_img/thinker.png
description: "My mother's WordPress site sent her a warning: 100% CPU, for hours, overnight."
further_reading:
  - title: "The Effective Executive: The Definitive Guide to Getting the Right Things Done"
    url: "https://www.amazon.com/dp/0060833459/ref=nosim?tag=danielscheufl-20"
    type: book
    source_url: "https://www.amazon.com/Effective-Executive-Definitive-Harperbusiness-Essentials/dp/0060833459"
    affiliate: true
    cover: "the-effective-executive.jpg"
---

~690 Words | ~3min Read

My mother's WordPress site sent her a warning: 100% CPU, for hours, overnight. By the time I got involved, it had run hot around the clock for three or four days. Bots, clearly. But bots doing what?

She had already been working it. She'd talked to her host's support bot and started pulling logs. I suggested blocking China and Russia as a stopgap. It did nothing. Then the support bot recommended a filter on query-string length. And mom sent me a screenshot with one question: does this look right?

That question is where the specialist's job starts. AI gives everyone access to [average-level output from every specialty, including mine](/blog/ai-as-adapter/). Average-level means some of it is wrong. Here's the rub, the non-specialist holding the answer can't tell which part. Someone has to check that the answer means what it says. A confident answer that looks good is not the same as one that works.

So I checked. In Excel, I measured the real query lengths in the host's traffic logs. The filter would have caught none of the traffic. Now, The export was also capped at 10,000 rows, so we only had a slice of the data to begin with! What to do, what to do?

The key intel came from somewhere else: WordPress's own logs. I set up a dedicated Claude workspace with notes on the site, what we had already ruled out, and what each log was. Then I loaded those logs and asked it to hunt for bot patterns. It found one unpublished page built with nested paginated query loops. That page could produce a huge number of URLs. And guess, what? The bots were crawling every combination, potentially millions of them! But I didn't take the agent's word for it. Before I changed anything, I reproduced it by hand with ever-longer query strings.

Now, the irony. The support bot's original guess was wrong, but its filter structure was useful. I didn't patch its answer, because a mistake you build on stays in the context. I opened a fresh Claude session. Then I gave the agent that structure as one input, and had it re-target the pattern we had verified in the logs. The support bot's conclusion never came true. A handful of `.htaccess` rules now return a 404 for that pattern across the whole site.  I tested on the known page. The traffic stopped at once. Then we removed the pagination from the page.

Notice what made the difference. It was not prompt wizardry or a smarter model. Mom and I had the same kind of tools. What differed was the work around them. Up front, give the AI a workspace and notes, so it [knows what you mean](/blog/translation-is-your-job/). Clear intent gets you useful output. It doesn't tell you whether to trust it. We used the app's own logs, not just the host's. Then check its claims against the data yourself. Finally, Test the fix before you trust it.

That's 'Smart Trust': trust one answer provisionally, sized to the risk, then verify before you act. It isn't blind trust. It isn't the earned trust you'd want before you hand work to a autonomous agent either. Now when AI builds an artifact that a script can test, [let it run that script](/blog/self-validating-ai-workflows/). Here,  the AI was advising on a live site it couldn't test. The final call on whether it's right stays with a person.

None of that takes deep expertise to start. Asking "is this right?" before you act is a habit anyone can learn. But knowing which logs to open, and recognizing nested pagination for what it was, came from my experience. Mom had the tools and still needed someone to call. But our  process is copy-able. The judgment inside it takes practice.

We survived, and we found where the landmine was buried. Now think about who calls you when AI advice goes sideways. You can't expect them to become specialists. So, what questions do they need to answer before they act, instead of after? I also wrote up how we changed her design process to avoid the next landmine  in [this post](/blog/evaluating-ai-suggested-designs/). Check it out!
