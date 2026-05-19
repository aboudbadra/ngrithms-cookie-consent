import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface FeatureCard {
  title: string;
  body: string;
  anchor?: string;
}

const FEATURES: readonly FeatureCard[] = [
  {
    title: 'Standalone & signals-first',
    body: 'Built ground-up for Angular 17+. No NgModules, signals as the primary state surface, observables only as bridges.',
  },
  {
    title: 'Banner + modal + badge',
    body: 'Drop-in standalone components for the consent UI: <code>&lt;ngr-consent-banner&gt;</code>, <code>&lt;ngr-consent-modal&gt;</code>, and a floating <code>&lt;ngr-consent-badge&gt;</code> reopener.',
    anchor: 'default-ui',
  },
  {
    title: 'Reactive consent gating',
    body: 'Structural directive <code>*ngrIfConsent</code> mounts / unmounts iframes, embeds, and components in lockstep with consent. Has an optional <code>; else</code> template.',
    anchor: 'if-consent',
  },
  {
    title: 'Script loader',
    body: 'ScriptLoaderService.load() injects a <code>&lt;script&gt;</code> tag on grant and removes it on revoke — the safe way to wire third-party SDKs to consent.',
    anchor: 'script-loader',
  },
  {
    title: 'Theme presets + CSS vars',
    body: 'Four built-in themes (default / dark / minimal / rounded) plus every visual surface exposed as a <code>--ngrithms-*</code> CSS custom property for brand makeovers.',
    anchor: 'theming',
  },
  {
    title: 'Headless mode',
    body: 'Set <code>theme: \'none\'</code> to ship zero CSS from the library. Style the consent UI from scratch via semantic class names.',
    anchor: 'headless',
  },
  {
    title: 'Google Consent Mode v2',
    body: 'Adapter that forwards consent decisions to <code>gtag(\'consent\', \'update\', ...)</code> automatically, with sensible defaults on init.',
    anchor: 'ga-consent-mode',
  },
  {
    title: 'SSR-safe & zero deps',
    body: 'All DOM access guarded by isPlatformBrowser. No runtime dependencies — just Angular peer.',
  },
];

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero">
      <span class="hero__badge">Angular 17–21 · Standalone · Signals</span>
      <h1 class="hero__title">
        Modern Angular <span class="hero__title-mark">cookie consent</span>
      </h1>
      <p class="hero__subtitle">
        Signals-first, SSR-safe, zero runtime dependencies. Drop-in banner / modal / badge,
        reactive consent gating, script loader, four theme presets, and a Google Consent Mode
        v2 adapter — all behind one <code>provideCookieConsent()</code> call.
      </p>
      <div class="hero__actions">
        <a routerLink="/quick-start" class="btn btn--primary">Quick Start →</a>
        <a routerLink="/examples" class="btn">See examples</a>
        <a
          href="https://github.com/aboudbadra/ngrithms-cookie-consent"
          target="_blank"
          rel="noopener"
          class="btn"
        >
          GitHub
        </a>
      </div>
      <div class="hero__install">
        <span class="hero__install-prompt">$</span>
        <code>npm install &#64;ngrithms/cookie-consent</code>
      </div>

      <div class="badges">
        <a
          class="badge"
          href="https://www.npmjs.com/package/@ngrithms/cookie-consent"
          target="_blank"
          rel="noopener"
          aria-label="npm version"
        >
          <span class="badge__label">npm</span>
          <span class="badge__value">v0.6.0</span>
        </a>
        <span class="badge">
          <span class="badge__label">deps</span>
          <span class="badge__value">0</span>
        </span>
        <span class="badge">
          <span class="badge__label">angular</span>
          <span class="badge__value">17 → 21</span>
        </span>
        <span class="badge">
          <span class="badge__label">SSR</span>
          <span class="badge__value">safe</span>
        </span>
        <span class="badge">
          <span class="badge__label">themes</span>
          <span class="badge__value">4 + headless</span>
        </span>
        <span class="badge">
          <span class="badge__label">GDPR / CCPA</span>
          <span class="badge__value">ready</span>
        </span>
        <span class="badge">
          <span class="badge__label">license</span>
          <span class="badge__value">MIT</span>
        </span>
      </div>
    </section>

    <section class="cards">
      @for (f of features; track f.title) {
        @if (f.anchor) {
          <a class="card card--link" [routerLink]="['/examples']" [fragment]="f.anchor">
            <h3 class="card__title">{{ f.title }}</h3>
            <p class="card__body" [innerHTML]="f.body"></p>
            <span class="card__cta">See example →</span>
          </a>
        } @else {
          <div class="card">
            <h3 class="card__title">{{ f.title }}</h3>
            <p class="card__body" [innerHTML]="f.body"></p>
          </div>
        }
      }
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .hero {
        position: relative;
        text-align: center;
        padding: 56px 16px 40px;
      }
      .hero::before {
        content: '';
        position: absolute;
        inset: 0 -200px;
        background:
          radial-gradient(ellipse 60% 80% at 50% 0%, var(--brand-soft) 0%, transparent 60%);
        pointer-events: none;
        z-index: -1;
      }
      .hero__badge {
        display: inline-block;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--brand);
        background: var(--brand-soft);
        padding: 5px 10px;
        border-radius: 999px;
        margin-bottom: 18px;
      }
      .hero__title {
        margin: 0 0 12px;
        font-size: 48px;
        font-weight: 800;
        letter-spacing: -0.025em;
        color: var(--ink);
        line-height: 1.05;
      }
      .hero__title-mark {
        background: linear-gradient(120deg, var(--brand) 0%, #6366f1 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
      .hero__subtitle {
        margin: 0 auto;
        max-width: 660px;
        color: var(--ink-soft);
        font-size: 17px;
        line-height: 1.55;
      }
      .hero__actions {
        margin-top: 28px;
        display: flex;
        gap: 10px;
        justify-content: center;
        flex-wrap: wrap;
      }
      .btn {
        font: inherit;
        font-size: 14px;
        font-weight: 500;
        padding: 10px 18px;
        border-radius: var(--r-md);
        border: 1px solid var(--border-strong);
        background: var(--surface);
        cursor: pointer;
        color: var(--ink);
        text-decoration: none;
        transition:
          background 120ms ease,
          border-color 120ms ease,
          transform 120ms ease;
      }
      .btn:hover {
        background: var(--surface-muted);
        text-decoration: none;
        transform: translateY(-1px);
      }
      .btn--primary {
        background: var(--ink);
        color: #ffffff;
        border-color: var(--ink);
      }
      .btn--primary:hover {
        background: #000;
        color: #ffffff;
      }
      .hero__install {
        margin-top: 22px;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        background: var(--surface-code);
        border-radius: var(--r-md);
        padding: 0;
        box-shadow: var(--shadow-md);
      }
      .hero__install-prompt {
        color: rgba(226, 232, 240, 0.45);
        font-family: var(--font-mono);
        font-size: 13px;
        padding: 10px 0 10px 14px;
        user-select: none;
      }
      .hero__install code {
        color: var(--surface-code-fg);
        font-size: 13px;
        font-family: var(--font-mono);
        padding: 10px 14px 10px 4px;
        background: transparent;
      }

      .badges {
        margin-top: 24px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 6px;
      }
      .badge {
        display: inline-flex;
        align-items: stretch;
        font-family: var(--font-mono);
        font-size: 11px;
        font-weight: 500;
        border-radius: var(--r-sm);
        overflow: hidden;
        border: 1px solid var(--border);
        background: var(--surface);
        text-decoration: none;
        color: inherit;
        line-height: 1;
        transition: border-color 120ms ease;
      }
      a.badge:hover {
        border-color: var(--brand-soft-strong);
        text-decoration: none;
      }
      .badge__label {
        padding: 5px 7px;
        background: var(--surface-muted);
        color: var(--ink-muted);
        border-right: 1px solid var(--border);
      }
      .badge__value {
        padding: 5px 8px;
        color: var(--ink);
      }
      a.badge .badge__value {
        color: var(--brand);
        font-weight: 600;
      }

      .cards {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
        gap: 16px;
        margin-top: 20px;
      }
      @media (min-width: 1200px) {
        .cards {
          grid-template-columns: repeat(auto-fill, minmax(420px, 1fr));
        }
      }
      .card {
        position: relative;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        padding: 20px 20px 18px;
        text-decoration: none;
        color: inherit;
        box-shadow: var(--shadow-sm);
        transition:
          border-color 160ms ease,
          box-shadow 160ms ease,
          transform 160ms ease;
        overflow: hidden;
      }
      .card::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 3px;
        background: transparent;
        transition: background 160ms ease;
      }
      .card--link {
        cursor: pointer;
      }
      .card--link:hover {
        border-color: var(--brand-soft-strong);
        box-shadow: var(--shadow-hover);
        transform: translateY(-2px);
        text-decoration: none;
      }
      .card--link:hover::before {
        background: var(--brand);
      }
      .card__title {
        margin: 0 0 8px;
        font-size: 15px;
        font-weight: 600;
        color: var(--ink);
        letter-spacing: -0.005em;
      }
      .card__body {
        margin: 0;
        font-size: 13px;
        line-height: 1.55;
        color: var(--ink-soft);
      }
      .card__body code {
        background: var(--surface-muted);
        padding: 1px 5px;
        border-radius: 4px;
        font-size: 11.5px;
      }
      .card__cta {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        margin-top: 12px;
        font-size: 12px;
        font-weight: 600;
        color: var(--brand);
      }
      @media (max-width: 640px) {
        .hero {
          padding: 32px 12px 24px;
        }
        .hero__title {
          font-size: 36px;
        }
        .hero__subtitle {
          font-size: 15px;
        }
      }
    `,
  ],
})
export class FeaturesComponent {
  protected readonly features = FEATURES;
}
