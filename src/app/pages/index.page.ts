import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouteMeta } from '@analogjs/router';
import { features, things } from '../data/things';
import { updates } from '../data/updates';
import { FeaturePanel } from '../components/feature-panel';
import { ThingCard } from '../components/thing-card';
import { UpdateList } from '../components/update-list';

export const routeMeta = {
  title: 'Quantum Observer',
} satisfies RouteMeta;

@Component({
  selector: 'qo-home',
  imports: [RouterLink, FeaturePanel, ThingCard, UpdateList],
  template: `
    <section class="wrap intro">
      <h1>I’m Bobby Quantum, and I make things for fun.</h1>
    </section>

    <section class="wrap">
      <div class="features">
        @for (feature of features; track feature.name) {
          <qo-feature-panel [feature]="feature" />
        }
      </div>
    </section>

    <section class="wrap columns">
      <div class="updates">
        <div class="head">
          <h2>Updates</h2>
          <a routerLink="/updates">All updates</a>
        </div>
        <qo-update-list [updates]="updates" />
      </div>
      <div class="others">
        <div class="head">
          <h2>Other things</h2>
          <a routerLink="/things">All things</a>
        </div>
        @for (thing of things; track thing.name) {
          <qo-thing-card [thing]="thing" />
        }
      </div>
    </section>
  `,
  styles: `
    .intro { padding-top: var(--space-5); padding-bottom: 32px; }
    .intro h1 {
      margin: 0;
      max-width: 30ch;
      font-family: var(--font-display);
      font-size: clamp(26px, 3.2vw, 36px);
      line-height: 1.3;
    }

    .features { display: flex; flex-direction: column; gap: var(--space-4); }

    .columns {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      gap: var(--space-5) var(--space-6);
      padding-top: 56px;
    }
    .updates { flex: 1 1 560px; min-width: 0; }
    .head { display: flex; justify-content: space-between; align-items: baseline; gap: var(--space-3); margin-bottom: 8px; }
    .head a { font-size: 15px; }
    h2 { font-size: 30px; line-height: 36px; }
    .others { flex: 1 1 320px; min-width: 0; display: flex; flex-direction: column; gap: var(--space-3); }
    .others .head { margin-bottom: 4px; }
  `,
})
export default class Home {
  readonly features = features;
  readonly things = things;
  readonly updates = updates;
}
