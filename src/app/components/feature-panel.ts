import { Component, computed, input } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { Feature, stats } from '../data/things';
import { CommitBars } from './commit-bars';

/** A big panel for one thing at the top of the home page. */
@Component({
  selector: 'qo-feature-panel',
  imports: [CommitBars, DatePipe, DecimalPipe],
  template: `
    @let f = feature();
    @let ink = repo();
    <article class="feature">
      <div class="feature__top">
        <div class="feature__text">
          <div class="label">{{ f.label }}</div>
          <h2>{{ f.name }}</h2>
          <p>{{ f.description }}</p>
          <p class="aside">{{ f.aside }}</p>
          <div class="actions">
            <a class="btn btn--primary" [href]="f.source">Source on GitHub</a>
            <a class="btn btn--secondary" [href]="f.live.href">{{ f.live.label }}</a>
          </div>
          <dl class="stats">
            <div><dt class="label">Commits, last year</dt><dd>{{ ink.commitsYear | number }}</dd></div>
            @if (ink.prsMergedYear) {
              <div><dt class="label">Pull requests merged</dt><dd>{{ ink.prsMergedYear | number }}</dd></div>
            }
            @if (ink.release; as release) {
              <div><dt class="label">Latest release</dt><dd>{{ release.tag }}</dd></div>
            }
            @if (ink.lastCommit) {
              <div><dt class="label">Last change</dt><dd>{{ ink.lastCommit | date: 'd MMM' : 'UTC' }}</dd></div>
            }
          </dl>
        </div>
        <figure class="feature__shot">
          <img [src]="f.image.src" [alt]="f.image.alt" [attr.width]="f.image.width" [attr.height]="f.image.height" />
          <figcaption>{{ f.image.caption }}</figcaption>
        </figure>
      </div>
      @if (showActivity()) {
        <div class="feature__activity">
          <div class="label activity__head"><span>Commits per week</span><span>The last 52 weeks</span></div>
          <qo-commit-bars [weeks]="ink.weeks" [weekStart]="ink.weekStart" [height]="72" [gap]="3" [months]="true" />
        </div>
      }
    </article>
  `,
  styles: `
    :host { display: block; }
    .feature {
      display: flex;
      flex-direction: column;
      gap: var(--space-5);
      padding: clamp(24px, 4vw, 48px);
      border-radius: var(--radius-l);
      background: var(--night-raised);
    }
    .feature__top { display: flex; flex-wrap: wrap; gap: 32px 56px; }
    .feature__text { flex: 1 1 380px; min-width: 0; display: flex; flex-direction: column; gap: 18px; }
    h2 { font-size: clamp(60px, 8vw, 104px); line-height: 0.95; }
    .feature__text p { margin: 0; font-size: 18px; line-height: 29px; max-width: 44ch; }
    .feature__text p.aside { color: var(--dusk); }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 4px; }
    .stats { display: flex; flex-wrap: wrap; gap: var(--space-3) var(--space-5); margin: 8px 0 0; }
    .stats dt { letter-spacing: 0.08em; }
    .stats dd { margin: 4px 0 0; font-family: var(--font-display); font-size: 34px; line-height: 40px; }
    .feature__shot { flex: 1.2 1 420px; min-width: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
    .feature__shot img {
      display: block;
      width: 100%;
      height: auto;
      border-radius: var(--radius-m);
      border: 1px solid var(--haze);
    }
    .feature__shot figcaption { font-family: var(--font-mono); font-size: 12px; color: var(--dusk); }
    .activity__head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin-bottom: 10px; letter-spacing: 0.08em; }
  `,
})
export class FeaturePanel {
  readonly feature = input.required<Feature>();
  readonly repo = computed(() => stats[this.feature().repo]);

  /** The bars say nothing about something new, so they wait until there are eight weeks with commits. */
  readonly showActivity = computed(() => this.repo().weeks.filter(Boolean).length >= 8);
}
