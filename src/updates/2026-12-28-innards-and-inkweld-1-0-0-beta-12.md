---
title: innards, and Inkweld 1.0.0-beta.12
slug: 2026-12-28-innards-and-inkweld-1-0-0-beta-12
date: 2026-12-28
tag: innards · Inkweld
summary: A new thing, a music studio you can open all the way down. Also a new Inkweld beta, and if you run it with Docker, please check one thing before you update.
---

Two things today: something new, and a new Inkweld beta. If you run Inkweld with Docker, please read [the part about updating](/updates/2026-12-28-innards-and-inkweld-1-0-0-beta-12#docker) first.

## innards

[innards](https://innards.quantum.observer) is a music studio you can open all the way down. It has tracks, a piano roll, a mixer, and 126 synths, instruments and effects, and every one of those is made of parts you can get at.

Double-click a synth, open its wiring, and you can watch the sound run through the cables while the song plays. Most of the boxes in there have more wiring inside them. Keep going and you get to a single multiplication, or a single transistor. You can move a cable at any point and hear the difference straight away, and undo puts it back.

<figure>
  <img src="/images/innards-circuit.webp" alt="A diode ladder filter drawn as a circuit in innards, coloured by voltage, with an oscilloscope below showing the signal going in and coming out" width="1600" height="1000" />
  <figcaption>The filter from an acid line, with a scope on its input and output</figcaption>
</figure>

It also has singers. You write words on the notes and they sing them.

There are 19 demo songs to take apart. Good ones to start with are “Moths at the Transformer”, where the synth is a circuit from its oscillators to its amplifier, and “Missed the Last Bus”, which is ska with a diesel engine in the band.

It runs [in your browser](https://innards.quantum.observer), and there’s [a Mac app](https://github.com/bobbyquantum/innards#getting-it) for Apple silicon. Playing notes live is about a tenth of a second late in the browser, so use the Mac app for that if you can. It’s at 0.9.4, and songs you save now will open in later versions. The [source is on GitHub](https://github.com/bobbyquantum/innards), and if something breaks, please [open an issue](https://github.com/bobbyquantum/innards/issues).

## Inkweld 1.0.0-beta.12

<h3 id="docker">If you use Docker, check this before you update</h3>

If your `.env` file was copied from `.env.example`, your chapters and pictures may be inside the container instead of the data volume, and updating to [beta.12](https://github.com/bobbyquantum/inkweld/releases/tag/v1.0.0-beta.12) would delete them. [The docs](https://inkweld.org/docs/installation/docker#updating) have a command that tells you where they are, and how to move them if you need to. If you use Watchtower, turn it off until you’ve checked.

Look inside your backups too. If you use Docker Compose, the backup command that used to be in the docs made empty ones ([#1876](https://github.com/bobbyquantum/inkweld/pull/1876)).

### What’s new

- You can lay out your project’s home page yourself, with text, images, links, documents and folders ([#1846](https://github.com/bobbyquantum/inkweld/pull/1846)).
- Timelines have been redesigned, and date fields have a picker that uses your story’s own calendar ([#1848](https://github.com/bobbyquantum/inkweld/pull/1848)).
- Worldbuilding templates can have tabs for prose and for a canvas, so a character can have a backstory and a place can have a map ([#1847](https://github.com/bobbyquantum/inkweld/pull/1847)).
- There are four animated backgrounds, and one of them, Highlands, is the new default ([#1893](https://github.com/bobbyquantum/inkweld/pull/1893)).

A lot of the fixes are about not losing writing. Edits made at the same time no longer duplicate the project tree ([#1871](https://github.com/bobbyquantum/inkweld/pull/1871)), windows still on an older version no longer delete newer content ([#1877](https://github.com/bobbyquantum/inkweld/pull/1877)), and blank character sheets no longer replace filled-in ones ([#1883](https://github.com/bobbyquantum/inkweld/pull/1883)). If you share projects with a public link, private files and hidden comments are now kept from public readers ([#1845](https://github.com/bobbyquantum/inkweld/pull/1845)).

I didn’t post about beta.10 or beta.11. Between them they added a Trash you can restore things from ([#1794](https://github.com/bobbyquantum/inkweld/pull/1794)), a command palette ([#1793](https://github.com/bobbyquantum/inkweld/pull/1793)), and settings for the editor’s font, size, spacing and width ([#1792](https://github.com/bobbyquantum/inkweld/pull/1792)).

The [release notes](https://github.com/bobbyquantum/inkweld/releases) have everything else. You can try it at [inkweld.app](https://inkweld.app), and if something breaks, please [open an issue](https://github.com/bobbyquantum/inkweld/issues).
