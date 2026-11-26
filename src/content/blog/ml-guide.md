---
title: ML Guide
description: "A complete guide on how to approach learning Machine Learning, both from a knowledge perspective and for intern season at IITG. I think there's something for everyone here, from a complete beginner to someone fairly experienced."
date: 2026-11-27
---

## Contents

- [Preliminaries](#preliminaries)
  - [Math](#math)
  - [Coding](#coding)
- [Getting Started](#getting-started)
  - [Building a good breadth](#building-a-good-breadth)
  - [Building a good Depth](#building-a-good-depth)
    - [Advanced Deep Learning and LLMs](#advanced-deep-learning-and-llms---45)
    - [Reinforcement Learning](#reinforcement-learning---45)
    - [AI Agents](#ai-agents-45)
    - [Natural Language Processing](#natural-language-processing-44)
    - [Computer Vision](#computer-vision-34)
    - [Inference](#inference-25)
    - [ML Systems and Kernel Engineering](#ml-systems-and-kernel-engineering-25)
- [Pursuing ML Research](#pursuing-ml-research)
- [FAQs](#faqs)
- [Closing Thoughts](#closing-thoughts)

## Introduction

In this blog I hope to give everyone a detailed guide on how to approach learning ML, both for intern interviews as well as for general knowledge. The resources here are my personal opinion on what I found to be helpful, there could be others as well. I encourage you to do some research on your own.

**I’ll rank every resource with two numbers on a scale of 1 to 5. The first will denote its importance strictly for intern interviews at IITG, the next will be how important / useful I think this is to know in general. Again a lot of personal opinion here.**

Eg. Something getting (3,5) would mean I think this has a 3 out of 5 importance from an interview perspective, but I think it's very good to know about this in general, hence giving it the second 5.

## Preliminaries:

### Math:

A lot of ML is just math, make sure to familiarise yourself with these things first, it’ll help a lot later.

**Some important topics:**

**Probability and Statistics (5,5)** - Best resource is any Probability and Random Processes course you have in Sem 2 or later. Study that properly and save the notes/slides for later. Other resources:

- [Probability Course](https://probabilitycourse.com/) - Chapters 0-7
- [Stat 110 by Harvard](https://youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo&si=AWnZoWP82tU5ziMs) - great but extensive

Probability is extremely important for Quant, ML and Data Science interviews. Also helps a lot in CP, IICPC Quantfest etc. In my opinion the single most important thing to know after CP/DSA.

**Linear Algebra (3,5)** - Your Sem 2 Math course is enough, use notes/slides from that if you still have it. Other than that some resources:

- [3 Blue 1 Brown’s essence of linear algebra playlist](https://youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab&si=yBwJxwvFj7inbTZN)
- [MIT Gilbert Strang course](https://youtu.be/7UJ4CFRGd-U)

Personally I’d recommend 3B1B’s playlist, it's a lot simpler and provides all the intuition required. The MIT playlist is extremely extensive, feel free to have a look at the topics and study them with the help of AI. Watching all the lectures might be a bit overkill. For interviews, direct questions about linear algebra are rare but since it forms the basis of so much of math I’d recommend revising it once.

**Calculus (2,5)** - Again the best resource would be the Sem 1 math course. From an ML perspective, have very clear ideas about multivariable calculus, gradients and partial derivatives, chain rule etc.

- [MIT MVC course](https://youtube.com/playlist?list=PL4C4C8A7D06566F38&si=RCjlbQKYUDJRHs5G)
- [IIT Roorkee MVC course](https://youtube.com/playlist?list=PL1XTxGlLddCzE1mHJVul22iGYE5NrSB3I&si=zIsxH8wFl1yhQzer)

Look up the specific topics from these courses that you feel needs revision. I gave a low score for interns because ideally no one will ask you a direct calculus question for your interview, but for a bunch of Finance / Data Science roles the OA’s are an “Aptitude test” which is basically some JEE level calculus and probability for the most part, along with some ML fundamentals so don’t skip this. If you scored well in MA101 or equivalent you should be fine after a brief revision.

### Coding:

**Python, Numpy and Pandas** (3,5) - Very good to know but probably not very important since we’ll likely not be writing any code ourselves. Gets a 3 for interns because almost everyone uses C++ for DSA/CP. Resources:

- Any Python programming lab course (if you had any)
- [Python Crash Course Book](https://ehmatthes.github.io/pcc_3e/)
- [Python Video](https://youtu.be/K5KVEU3aaeQ)
- [Numpy Tutorial](https://youtu.be/QUT1VHiLmmI)
- [Pandas Tutorial](https://youtu.be/2uvysYbKdjM)

Numpy is used for mathematical and scientific operations, Pandas is used for data handling. Also have a look at the official documentation for these.

**Importance of ML Coding in interviews -** Very very few companies will ask you to implement ML algorithms in interviews. Is it worth knowing then? Solely from an intern perspective probably not, but it depends. I’ll say that the few companies that do ask ML Coding generally are the best of the best, so if you feel your profile is up to that level (this includes other things like Branch, Department Rank) then go for it. In general though I’d say from a knowledge perspective it’s always good to be familiar with the basics of things so you can never go wrong learning how to implement ML algorithms.

## Getting Started:

I like to divide ML into breadth and depth. Breadth refers to a broad range of topics that everyone must cover, both from an interview or knowledge perspective. These things are used frequently in projects and can also be expected in Data Science / ML interviews.

Depth refers to a specific domain that you choose, that interests you and you decide to dive deep in. For the most part, depth isn’t required for intern SDE / Quant interviews. But be sure to have in depth knowledge of any ML concept that you include in your resume or is used in your project. Once you include something in your resume it ideally means you really know what that is.

A caveat : a few companies do go quite in depth for interviews, but this is company specific. If a certain company literally does image processing, they’d expect you to have good Computer Vision depth.

A couple roles that purely mention ML Engineer / AI Research Intern would also require you to have great depth, but they’re quite less.

## Building a good breadth:

My best recommendation to start would be [Andrew Ng’s ML Specialization](https://www.coursera.org/specializations/machine-learning-introduction) (5,5). It starts assuming you know nothing and ends up at a fairly decent level. Follow this up with the [Deep Learning Specialization](https://www.coursera.org/specializations/deep-learning) (5,5).

If you do these two courses properly, you’re honestly way ahead of everyone else. They cover almost the entire breadth necessary. An issue with this is everyone mostly watches the videos on 2x and feels it's way too easy. The problem is you’ll likely forget everything in a few months, which isn’t great. My way of doing this “properly” would be to make handwritten notes, or digitized ones that you can refer to for later. Write down the equations and question *why* it is this way.

Other resources:

- [Stanford CS229](https://youtube.com/playlist?list=PLaqpC4kq8Gpw&si=LMtEj9wRTwQuSak0) (4,5) - A great course by a great university. Math-heavy, but if you understand this course properly you’re more than set. Very good breadth coverage.
- [Statquest YT Channel](https://www.youtube.com/@statquest) (5,5) - A brilliant youtube channel which explains ML in a fun and interesting way. Highly recommend if you’re bored of the others.
- [ML blogs on this website](https://codingclub.in/blog) (filter by ML tag) (5,5) - they’re specifically designed to cover all ML Fundamentals. Some of them might be hard to read but the content is important, complete coverage of them would mean you’re set for intern interviews.
- [CampusX YT Channel](https://www.youtube.com/@campusx-official) (5,5)

I listed 5 resources in total for breadth, if you do any 2 you should be good to go. Again “doing” here implies actually learning it well and making sure it gets in your head. My personal recommendation of doing this is studying how you’d study for a course / subject. Make notes, revise a couple of times. Writing is a very powerful exercise. Much better returns than just watching some vids.

## Building a good Depth:

By this point you should be familiar with basic ML and DL. Basic regression and classification techniques, neural nets etc. should all be at your fingertips. Like I said before, having a solid breadth + depth in the areas of your projects should put you in a very good place your intern season.

That said if you’re aiming for an ML oriented profile, it’s necessary to have a niche / domain you pick that you really showcase some expertise in. I’ll now list a few of these domains, ranked in order of importance (personal opinion)

**You’ll notice some low scores (especially interview relevance) for some of these resources and that's simply because I think there’s diminishing returns after a point.** Some of these resources will be graduate level or research oriented and there’s really no need to know all that unless you’re tailoring your profile specific to that domain, in which case the resource will easily be a 5 or more (However I don’t recommend keeping such a narrow profile for your intern season)

## Advanced Deep Learning and LLMs - (4,5)

**LLM Prerequisites - Some degree of comfort with NLP**

In my opinion the single most important topic to build depth in (especially LLMs). Been a super hot topic for the past couple years and a plus point to show that you’re really aware of the field and where it's heading.

Resources:

- [Stanford CS230](https://youtube.com/playlist?list=PLoROMvodv4rNRRGdS0rBbXOUGA0wjdh1X&si=EWKThsswx8Lj69__) (3,5) - Great for going deeper into DL.
- [Stanford CME295 (4,5)](https://youtube.com/playlist?list=PLakGfbKCei80&si=hkJIp-DhyF9dK7ui) - The gold standard for LLMs. 7 lectures, each roughly 1 hr 40 mins long. Worth every single minute. Teaches every important topic in sufficient detail, also touches briefly on agents (super hot topic rn, will talk about later).
- [Stanford CS336](https://youtube.com/playlist?list=PLoROMvodv4rMqXOcazWaTUHhq-yembLCV&si=G30kCsMGrKfE-JCD)  (selected lectures) (2,3) -  Significantly more advanced, if you can get through this fully consider yourself a master, you should be good to answer any question any company throws at you, even for full time roles. Some of the lectures dive quite deep into ML Systems and hardware.
- [Book of LLMs by Alisa Liu](https://alisawuffles.notion.site/alisa-s-book-of-llms) (3,4) - A great resource by a current OpenAI employee, made during her PhD. The topics are very nicely separated too.

You’ll find these harder to get through, and that's completely natural. The content is harder, so go through it slower, maybe a lecture every day or a couple of days. Remember you don’t *have* to do these, they’re interest oriented. If you feel like this isn’t your thing at all, that probably means this isn’t your domain of depth and that’s totally fine.

## Reinforcement Learning - (4,5)

**Prerequisites - Some degree of comfort with DL**

Another domain that I think is a very good choice of depth. The reason is RL is how LLMs are still improving, a lot of the tech behind AI Agents also is RL. It’s also extensively used in the finance and trading industry, so having good depth in RL is great even for Quants and HFTs.

Resources:

- [DeepMind RL Course](https://youtube.com/playlist?list=PLzuuYNsE1EZAXYR4FJ75jcJseBmo4KQ9-&si=x8PnokMwhXipXXhM) (4,5) - My best recommendation. The person teaching this is one of the best scientists of the field (lead engineer behind AlphaGo). Well worth watching fully.
- [Stanford CS234](https://youtube.com/playlist?list=PLoROMvodv4rN4wG6Nk6sNpTEbuOSosZdX&si=5KwhdXQBnpaTqTu4) (2,4) - Longer than the DeepMind one. More extensive.
- [Stanford CS224R (Deep RL)](https://youtube.com/playlist?list=PLoROMvodv4rPwxE0ONYRa_itZFdaKCylL&si=ey6ngFlqaSf9JvXV) (3,4) - A few more topics, some of which are quite useful to know. Watch lectures 1-11 if you have time.
- [Spinning up by OpenAI](https://spinningup.openai.com/en/latest/) (3,4) - Leans quite heavily into Deep RL, but if you don’t want to watch a bunch of long videos use this.
- [RL for LLMs Blog](https://cameronrwolfe.substack.com/p/llm-rl) (2,5) - Excellent to complement knowledge of LLMs.

Again these are pretty hard to get through, any 1 is enough to build good depth, provided you’re thorough with the resource. I’d recommend the DeepMind course to build a good broad foundation. You can pick from the others based on your more specific interests.

## AI Agents (4,5)

**Prerequisites - Decent familiarity with LLMs, RL (post training)**

I placed this lower than the two above because it's not a good idea to start with this without having a clue about DL and RL. Have a brief idea about the prerequisites, then start with this.

Every company any of us go into now will demand us to be familiar with using agents. This “usage” will mostly be practical, as in just prompting Claude, but I think it's impressive if you can show you’re aware of this field more than just prompting and you can show you really understand how these things work under the hood. This is also why I think one of the best investments you can make now is a paid AI subscription (my recommendation: Claude Pro / ChatGPT Plus)

Resources:

- [Stanford CS329Z](https://youtube.com/playlist?list=PLPRcF5HR02_U&si=il1U3IL2tTs1he8n) (4,5) - Golden. Covers basically all the important topics that we should be familiar with, and to a really deep extent too. I haven’t watched this fully yet and the videos are still rolling out as I write this, but I really like the content I’ve seen so far.
- [CMU 11-768](https://youtube.com/playlist?list=PLSN0qpDfUvTM&si=cNPGpO55flAVpn_m) (3,4) - Also very good, but more theoretical and research oriented.
- [Hugging Face Agents Course](https://huggingface.co/learn/agents-course/en/unit0/introduction) (5,5)- Smaller than the above ones, much more applied rather than theoretical.
- [Hugging Face MCP Course](https://huggingface.co/learn/mcp-course/unit0/introduction) (3,5) - A follow up to the Agents one, do if you have time.

The best way I’d go about this is doing some of either 1 of the Stanford or CMU courses to really build a solid theoretical understanding, then do the Hugging face course to do some actual coding and get an idea of the agentic frameworks used. Follow this up with a good agentic project and you should be good to go.

I’ll try to post separate blogs on some of the important topics eventually, but no promises :P

## Natural Language Processing (4,4)

You’ll need to know this to understand LLMs well. The bulk of LLMs start from the transformer, but there’s a long history of NLP before that itself.

Resources:

- [Stanford CS224N](https://youtube.com/playlist?list=PLoROMvodv4rOaMFbaqxPDoLWjDaRAdP9D&si=BzBRvBuKhI8O7mJQ) (4,3) - The single best resource for theory. All that's required really is the first 7 lectures, after that you should be good to go with learning LLMs. The rest of the lectures are rather specific.
- [Hugging Face NLP Course](https://huggingface.co/learn/llm-course/en/chapter1/1) (4,4) - The best resource for application.

Solid domain choice as a background for LLMs. Also I think classical (pre-LLM) NLP is really good to know, there are important terms and metrics that you should be familiar with before you start LLMs and whatnot. A lot of problem statements use NLP.

## Computer Vision (3,4)

No harm in choosing this if you’re interested. Lots of interesting applications but if you don’t have a specific inclination to image processing I’d say there are better options.

Resources:

- [Stanford CS231N](https://youtube.com/playlist?list=PLoROMvodv4rOmsNzYBMe0gJY2XS8AQg16&si=AcwakZf191F9RkXW) (3,3) - Lectures 1-10 are cool after that it strays a little imo.
- [Stanford CME296](https://youtube.com/playlist?list=PLoROMvodv4rNdy8rt2rZ4T2xM0OjADnfu&si=rZ5wPS7v7DH1nb81) (1,3) - Putting it here because the content is very good but also very specific. It does cover VLMs though and multimodality is good to know.
- [Hugging Face CV Course](https://huggingface.co/learn/computer-vision-course/unit0/welcome/welcome) (4,4) - Short and great for applying your learnt knowledge

Don’t let the low scores discourage you from choosing Computer vision. One of the focus areas of a rather major company that recruits every year is image processing. A lot of problem statements and projects will require some knowledge of Computer Vision so I think it's very useful. Just simply not as much if you don’t choose it as your domain of depth.

## Inference (2,5)

**Prerequisites - Thorough knowledge about LLMs**

A super hot field right now. In fact the most sought after skills in frontier labs now (OpenAI, Anthropic etc.) are either RL, Inference Engineers or ML Systems / Kernel engineers.

What even is inference?

Simply put, it’s the discipline of optimizing trained ML models so they generate predictions as fast, cheaply and reliably as possible in production.

Resources:

- [Inference Engineering Book](https://www.baseten.co/inference-engineering/book/) (2,5) - Made by Baseten (A premier AI inference and infra company). What I love about this is that it’s so easy to read and understand, unlike so many other resources. A beautiful and very valuable read, you don’t need many other resources once you read this.
- [Mastering LLM Techniques: Inference Optimization](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/) (3,5) - A great blog by NVIDIA, kind of a summary of the important points of the book.
- [vLLM and SGLang](https://youtu.be/vM3kzJIPvvw) (2,5) - Good video on the two most widely used open source LLM inference and serving engines.

## ML Systems and Kernel Engineering (2,5)

**Prerequisites - Good background knowledge on Operating Systems and Computer Architecture.**

What even is this?

It represents the hardware-software bridge of AI. Kernel engineers determine *how* different operations execute on physical hardware (GPUs, TPUs, CPUs) at maximum speed, minimum memory, and lowest cost.

Resources:

- [Making DL go brrr from first principles](https://horace.io/brrr_intro.html) (3,5) - The best blog I recommend to get started in this domain.
- [How to Scale your Model (first 2 chapters)](https://jax-ml.github.io/scaling-book/index) (2,5) - A great book to get started with. I haven’t read the later chapters, partly because it's specific to Google TPU’s, mostly because it gets very hard lol.
- [CMU ML Systems course](https://youtu.be/3TmIRW4N3zo) (2,4) - This course just started releasing its videos as I write this, but knowing its CMU they’ll probably do a good job.
- [Stanford CS336 (select lectures)](https://youtube.com/playlist?list=PLoROMvodv4rMqXOcazWaTUHhq-yembLCV&si=XIjYX6IkHEwrERGs) (3,4) - The more hardware oriented lectures (5-8)
- [An Intro to CUDA](https://siboehm.com/articles/22/CUDA-MMM) (1,3)
- [Umar Jamil Video](https://youtu.be/4jQTb6sRGLg) (3,4)
- [OpenAI Triton Docs](https://openai.com/index/triton/) (1,2)

Again don’t be misled by low scores. I’m writing them with relevance to our level. The point I’m trying to convey is that it’s extremely low RoI to wake up and decide that you’re gonna tryhard OpenAI’s tech stack to write high performing GPU kernels (Triton). That said, let’s say you do that. Well now if you were to magically land a frontier lab kernel engineer interview, you’d have a solid shot at getting in. But the realistic thing is that I don’t think those guys know IITG exists.

One scenario where something like this can work out is if you decide to do a research project with a prof in this domain, then it makes sense to go deep here. And eventually if you get a paper out of it, then everything’s more than worth it :)

The other case is you’re just very interested. That's perfectly fine, but don’t expect great things from the IITG intern season just knowing GPU Programming, we’re simply not expected to be this specialised at our level.

## Pursuing ML Research

### Why do it?

It’s simply a cool and educational experience. Quite a few people try some aspect of ML research after intern season, which is a good time because this is something very time consuming if you want to do it seriously. Real benefits arise if you end up with a research paper published at a reputed journal / conference, with your name as one of the authors. That is something extremely unique and impressive on an undergraduate resume, and depending on the paper quality, can potentially elevate your resume to a completely higher level. **For some context, I’d say a first author paper in NeurIPS / ICML / ICLR main conference (not workshop) is equally as prestigious as reaching ICPC Asia West finals.** Thats just my personal opinion, the keywords are first author and main conference. For some more context and justification, I do not know of any BTech student at IITG who has ever achieved this during their 4 undergrad years. Also, *very* few professors in IITG have papers in those conferences, they’re the hardest ones to get acceptance into.

### How to do it?

You almost certainly have to work with a professor. 2 ways to go about this - either with a prof outside IITG, or within.

**For a prof outside IITG** - Cold Mailing. Browse profiles of professors who have good recent publications in the fields of your interests, and send them a brief mail describing your interests in their research. Attach your resume and transcripts. The chances of reply are honestly quite low since most of the good professors get too many such mails. You’ll likely have to send multiple such mails before you hear a positive response, quite high effort.

**For a prof within IITG** - Look through different department websites and find profs who work in topics of your interest. Mail them similarly, introducing yourself. Most profs here should be open to working with you, they don’t expect any prerequisites as such (depends on the prof though). Meet them in person and discuss details.

## FAQs:

### How do I decide on a domain of depth?

**A :** First ask yourself if you even need to. Like I said, unless you have a specific inclination towards ML, maintaining a solid breadth is fine 90% of the time for interviews. You do need depth however for anything and everything you mention on your resume, so if you casually add words like ‘CUDA’, be ready to face the music.

Now, let's say you do enjoy ML and are sure you want to pursue a domain. Do some research and reading on your own. I listed one short resource for all domains, go through that. Ask AI a bit. Read blogs on the internet. Eventually you should land on something that interests you. If nothing does, ML isn’t your thing and you don’t need to find a domain of depth.

### Is Stanford paying you or something?

**A:** I wish, but no. Their courses are just that good if learnt properly. Have a look and you’ll see night and day differences between their courses and ours. My go to resource for almost anything new I want to learn is a reputed university course freely available online.

### Should I start hard grinding ML for intern season?

**A:** Depends on what roles you want to target, I think I gave a good idea on what to focus on if you do choose ML. One thing I will say is in general this field is seeing a huge upward trend and things are changing in the hiring scheme. There is a rise in AI assisted OA’s, and all companies I think will expect you to have some baseline knowledge of ML. Basically I really don’t think it's a good idea to be blank if/when someone asks you about ML. Now how much content you want to cover is up to you.

### What exactly should I mail profs for research?

**A:** Resume, transcripts and an indication of your research interests. Try to keep it as personal as possible, look through their recent publications and mention what parts interested you, even better if you suggest some modifications. Things like these show you actually care. Generally for IITG profs you’re not expected to have background experience in exactly what they’re working on, they just expect you to be hardworking. You can discuss further details when you meet them in person / online, i.e. what you expect from working with them (a research publication or just a short term project), how long you want to work for etc. Make sure you establish these things clearly beforehand.

## Closing Thoughts

I list a lot of resources that I found helpful, but there is simply no way for me to make an exhaustive list. This field moves so fast a lot of things I wrote today might not be so useful one year later.

The best way to build knowledge is by reading things yourself purely out of curiosity. There is so much great content available freely online, by even the most talented AI researchers.

Read blogs on the internet, follow newsletters of top AI labs, read posts on Medium, read the latest research papers. You’ll naturally find what interests you more in this manner. Once you find yourself immersed in something, that’s when you know you’re on the right track.

### Some of my favourite additional resources (miscellaneous):

Two of my favourite videos, that inspired my interest in ML. Highly recommend a watch:

[AlphaGo - the complete documentary](https://youtu.be/WXuK6gekU1Y) - The story behind how AI became unbeatable at one of the hardest board games, Go.

[The Thinking Game](https://youtu.be/d95J8yzvjbQ) - story behind the protein folding breakthrough by Google DeepMind

[DeepMind Research Page](https://deepmind.google/research/) - Brilliant reads about the latest tech. What I love about them is they seem to be a lot more focused on using AI for all the right reasons, i.e. for genuine problems in science.

[Research Hub](https://gunjandhanuka.github.io/research-hub/) - Learning notes of Gunjan, Coding Club Secretary 2022-2023 :). A wonderful resource for RL and ML Systems.

[DeepLearning AI Newsletter](https://www.deeplearning.ai/the-batch/tag/the-batch) - Interesting posts about a rather broad range of topics

[Sebastian Raschka’s Blog](https://sebastianraschka.com/) - Covers LLMs in great depth

[Andrej Karpathy’s YouTube Channel](https://www.youtube.com/@AndrejKarpathy) - One of the greatest AI researchers of our generation.

[Dwarkesh Patel](https://www.youtube.com/@DwarkeshPatel) - He often features some very high profile guests and the podcasts are often quite informative.

Also just because I list so many resources, by no means does that imply I’ve gone through all of them. In reality I’ve only done very few of these fully. But I’ve looked through each of them enough to recommend them. I still have so much to learn in so many of these domains but I’ve definitely done a fair amount of reading purely out of curiosity, and that is the skill I’d recommend one most to cultivate.
