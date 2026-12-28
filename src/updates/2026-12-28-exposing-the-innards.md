---
title: Exposing the innards
slug: 2026-12-28-exposing-the-innards
date: 2026-12-28
tag: innards · Inkweld
summary: innards, the music studio I’ve wanted since I was a teenager, is now live. Also, a note for anyone running Inkweld with Docker.
---

[innards](https://innards.quantum.observer) is now live, although still going through lots of tweaks and improvements.

There’s not that many moments in life where I’ve been in disbelief, but innards really put me there. When I was young, I had some classical music training, and while still in my teenage years I got a [QY20](https://www.yamaha.com/en/about/experience/innovation-road/collection/detail/2062/), then various trackers for Amiga, later Cubase and ReBirth. I loved all this software, and more loved how it all worked, but everything felt quite rigid and limited.

I was comfortable in the world of physical studios and also electronics, and had acquired a collection of samplers like the ESI-32 and various modules and effects units. But I hated the size of it all, and longed for software that I could easily wire up how I wanted, right down to the smallest detail, which was a large part of moving into studying Software Engineering.

Then Reason came out. And honestly it was 95% of everything I ever wanted. I could happily create the most horrific monstrosities of sound, and there were so many parameters to tune and ways to chain the effects that honestly my motivation for that last 5% got put on the back burner, and my qualifications were instead used to build a career in the world of commercial software development.

But every now and again I did come back to various experiments with sound and audio and go through periods of reconnecting to making music. But still every time I did try things, it did feel like being in someone else’s playground, and having to follow a set of rules handed down to me about what could and couldn’t be done.

I had a pretty clear idea in my head of what I wanted, and had been nudging and experimenting with AI over the last few years but never making a huge amount of progress. One of the most recent attempts had been sitting there for a month or so, and I had a lot of tokens available and a break from work, so the last week or so and some heavy prompting and steering has resulted in innards.

I won’t even pretend to fully understand every single line of code or even what is possible with this software. It has capabilities I haven’t even begun to explore. Pushing down the existential dread that a machine casually knocking out a piece of software like this overnight causes, it felt like some kind of magic happened.

So the first thing I wanted to do was take one of my unfinished songs called Somewhere Magic, and port it into innards, and finish it off within the editor. Here’s a link to that song, recorded along with the built-in visualiser, showing the innards in action.

<https://youtu.be/o30yrTLavuo>

innards runs [in your browser](https://innards.quantum.observer), and there’s [a Mac app](https://github.com/bobbyquantum/innards#getting-it) for Apple silicon. Playing notes live is about a tenth of a second late in the browser, so use the Mac app for that if you can. It’s at 0.9.4, and songs you save now will open in later versions. The [source is on GitHub](https://github.com/bobbyquantum/innards), and if something breaks, please [open an issue](https://github.com/bobbyquantum/innards/issues).

In other news, lots of Inkweld improvements, and several new beta versions released. There was a problem in the default .env.example that I had missed, so upgrades from a previous release need some extra steps as files would have been saving to the wrong location. If you run it with Docker, please check before you update, because updating can delete your writing. [The docs](https://inkweld.org/docs/installation/docker#updating) say what to do.

And don’t worry, even with innards, Inkweld is still a tool I’m using heavily every day myself for several creative projects and will be getting lots of attention as those develop.
