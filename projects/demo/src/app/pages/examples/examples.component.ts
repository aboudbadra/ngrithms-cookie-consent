import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  signal,
} from '@angular/core';
import {
  ConsentService,
  GoogleConsentMapping,
  IfConsentDirective,
  LanguageService,
  applyGoogleConsentMode,
  consentToGoogleConsentObject,
} from '@ngrithms/cookie-consent';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type Tab = 'preview' | 'code';
type ThemePreset = 'default' | 'dark' | 'minimal' | 'rounded';

interface ExampleSection {
  id: string;
  title: string;
  blurb: string;
}

const SECTIONS: readonly ExampleSection[] = [
  {
    id: 'default-ui',
    title: 'Banner, modal, and badge',
    blurb:
      "The drop-in consent UI is already mounted on this page. Toggle the banner, open the modal, accept / deny / reset — and watch the state panel above react.",
  },
  {
    id: 'if-consent',
    title: '*ngrIfConsent — reactive gating',
    blurb:
      'Mount / unmount content per CookieItem.key. Optional `; else` template for placeholders. Updates instantly as consent changes.',
  },
  {
    id: 'reactive-state',
    title: 'Reactive signals & state',
    blurb:
      'Read isGranted() as a signal in templates, subscribe to state$ in services, or pull the full ConsentState JSON.',
  },
  {
    id: 'script-loader',
    title: 'Script loader',
    blurb:
      'Defer third-party <script> injection until consent is granted. Removes the element on revoke — note that side effects on window persist until reload.',
  },
  {
    id: 'theming',
    title: 'Theme switching',
    blurb:
      'Four built-in themes plus a brand-makeover preset. The live preview applies the same CSS variable overrides each theme file ships.',
  },
  {
    id: 'headless',
    title: 'Headless mode',
    blurb:
      'theme: \'none\' ships no CSS from the library. Style the consent UI from scratch via semantic class names.',
  },
  {
    id: 'ga-consent-mode',
    title: 'Google Consent Mode v2',
    blurb:
      'Forward decisions to gtag(\'consent\', \'update\', ...) automatically. A fake gtag is wired up for this page so you can see the live payload.',
  },
  {
    id: 'custom-categories',
    title: 'Custom categories',
    blurb:
      'Use makeCategory(spec) with hand-picked CookieItems. Mix and match across the bundled items + your own.',
  },
];

const CODE_DEFAULT_UI = `// app.component.html
<ngr-consent-banner></ngr-consent-banner>
<ngr-consent-badge></ngr-consent-badge>

// Programmatic controls — inject ConsentService anywhere
import { ConsentService } from '@ngrithms/cookie-consent';

const consent = inject(ConsentService);
consent.acceptAll();   // grant everything
consent.denyAll();     // deny everything except essential
consent.open();        // re-open the banner
consent.openModal();   // open the detailed modal
consent.reset();       // clear the persisted decision`;

const CODE_IF_CONSENT = `<!-- Basic form: mounts only when consent is granted -->
<div *ngrIfConsent="'google_analytics'">
  <iframe src="https://analytics-embed/..."></iframe>
</div>

<!-- With an "else" placeholder -->
<div *ngrIfConsent="'youtube'; else ytPlaceholder">
  <iframe src="https://youtube.com/embed/..."></iframe>
</div>
<ng-template #ytPlaceholder>
  <p>Enable YouTube to play this video.</p>
</ng-template>`;

const CODE_REACTIVE_STATE = `import { Component, computed, inject } from '@angular/core';
import { ConsentService } from '@ngrithms/cookie-consent';

@Component({
  template: \`
    <p>Decided: {{ consent.hasDecided() }}</p>
    <p>Banner visible: {{ consent.bannerVisible() }}</p>
    <p>GA granted? {{ gaGranted() }}</p>
  \`,
})
export class StatusReadout {
  protected readonly consent = inject(ConsentService);
  protected readonly gaGranted = this.consent.isGranted('google_analytics');
}

// Observable bridge for RxJS-flavoured consumers:
consent.state$.subscribe((state) => save(state));
consent.item$('hotjar').subscribe((granted) => toggleHotjar(granted));`;

const CODE_SCRIPT_LOADER = `import { inject } from '@angular/core';
import { ScriptLoaderService } from '@ngrithms/cookie-consent';

const scripts = inject(ScriptLoaderService);

scripts.load({
  itemKey: 'google_analytics',
  src: 'https://www.googletagmanager.com/gtag/js?id=G-XXXXX',
  attrs: { async: true },
  onLoad: () => {
    (window as any).dataLayer ??= [];
    (window as any).gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', 'G-XXXXX');
  },
});

// On grant: <script> element injected.
// On revoke: <script> element removed. Note: globals it installed
// on window persist until page reload.`;

const CODE_THEMING = `/* Pick one — or set theme: 'none' for headless */
@import '@ngrithms/cookie-consent/themes/default.css';

/* Override individual variables anywhere in your stylesheet: */
:root {
  --ngrithms-banner-bg: #ffffff;
  --ngrithms-banner-radius: 20px;
  --ngrithms-btn-primary-bg: #4f46e5;
  --ngrithms-btn-radius: 999px;
  --ngrithms-switch-on: #4f46e5;
  --ngrithms-badge-bg: #4f46e5;
}

/* Or set provideCookieConsent({ theme: 'dark' }) to swap presets dynamically. */`;

const CODE_HEADLESS = `provideCookieConsent({
  theme: 'none',          // ship zero CSS from the library
  customClass: 'my-consent',
  categories: [/* ... */],
});

/* Target semantic class names from your own stylesheet */
.my-consent .ngr-consent-banner { /* root */ }
.my-consent .ngr-consent-banner__title { /* heading */ }
.my-consent .ngr-consent-banner__btn--primary { /* accept-all */ }
.my-consent .ngr-consent-modal { /* modal root */ }
.my-consent .ngr-consent-modal__switch { /* per-item toggle */ }
.ngr-consent-badge { /* floating opener */ }`;

const CODE_GA = `import { applyGoogleConsentMode } from '@ngrithms/cookie-consent';

const teardown = applyGoogleConsentMode(consentService, {
  mapping: {
    google_analytics: 'analytics_storage',
    google_ads: ['ad_storage', 'ad_user_data', 'ad_personalization'],
  },
  defaults: {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  },
});

// On init: gtag('consent', 'default', { ...defaults }).
// On every consent change: gtag('consent', 'update', { ...mapped }).
// Call teardown() to stop forwarding.`;

const CODE_CUSTOM_CATEGORIES = `import {
  provideCookieConsent,
  makeCategory,
  GOOGLE_ANALYTICS,
  HOTJAR,
  META_PIXEL,
  YOUTUBE,
} from '@ngrithms/cookie-consent';

const analytics = makeCategory({
  key: 'analytics',
  name: 'Analytics',
  description: 'Help us understand which features matter most.',
  items: [GOOGLE_ANALYTICS, HOTJAR],
});

const marketing = makeCategory({
  key: 'marketing',
  name: 'Marketing',
  description: 'Personalised content and ads.',
  items: [META_PIXEL],
});

const embeds = makeCategory({
  key: 'embeds',
  name: 'Embedded media',
  description: 'Third-party video and social embeds.',
  items: [YOUTUBE],
});

provideCookieConsent({
  privacyPolicyUrl: '/privacy',
  categories: [analytics, marketing, embeds],
});`;

const THEME_OVERRIDES: Record<ThemePreset, Record<string, string>> = {
  default: {},
  dark: {
    '--ngrithms-banner-bg': '#0f172a',
    '--ngrithms-banner-fg': '#e5e7eb',
    '--ngrithms-banner-fg-muted': 'rgba(229, 231, 235, 0.7)',
    '--ngrithms-banner-border': 'rgba(255, 255, 255, 0.08)',
    '--ngrithms-modal-backdrop': 'rgba(0, 0, 0, 0.7)',
    '--ngrithms-link': '#93c5fd',
    '--ngrithms-btn-primary-bg': '#ffffff',
    '--ngrithms-btn-primary-fg': '#0f172a',
    '--ngrithms-btn-secondary-fg': '#e5e7eb',
    '--ngrithms-btn-secondary-border': 'rgba(255, 255, 255, 0.2)',
    '--ngrithms-btn-ghost-fg': '#93c5fd',
    '--ngrithms-switch-on': '#93c5fd',
    '--ngrithms-switch-off': 'rgba(255, 255, 255, 0.2)',
    '--ngrithms-badge-bg': '#0f172a',
    '--ngrithms-badge-fg': '#e5e7eb',
    '--ngrithms-badge-border': 'rgba(255, 255, 255, 0.1)',
    '--ngrithms-footer-bg': 'rgba(255, 255, 255, 0.03)',
  },
  minimal: {
    '--ngrithms-banner-radius': '0',
    '--ngrithms-banner-shadow': 'none',
    '--ngrithms-btn-radius': '0',
    '--ngrithms-item-radius': '0',
    '--ngrithms-badge-radius': '0',
    '--ngrithms-badge-shadow': '0 0 0 1px rgba(0, 0, 0, 0.12)',
  },
  rounded: {
    '--ngrithms-banner-radius': '20px',
    '--ngrithms-banner-padding': '24px 28px',
    '--ngrithms-btn-radius': '999px',
    '--ngrithms-btn-padding': '10px 20px',
    '--ngrithms-item-radius': '16px',
    '--ngrithms-badge-radius': '999px',
    '--ngrithms-badge-size': '56px',
  },
};

const BRAND_MAKEOVER_VARS: Record<string, string> = {
  '--ngrithms-banner-bg': '#ffffff',
  '--ngrithms-banner-fg': '#1e1b4b',
  '--ngrithms-banner-fg-muted': 'rgba(30, 27, 75, 0.7)',
  '--ngrithms-banner-border': '#e0e7ff',
  '--ngrithms-banner-radius': '20px',
  '--ngrithms-banner-padding': '24px 28px',
  '--ngrithms-banner-shadow': '0 20px 50px rgba(79, 70, 229, 0.18)',
  '--ngrithms-banner-max-width': '760px',
  '--ngrithms-link': '#4f46e5',
  '--ngrithms-btn-radius': '999px',
  '--ngrithms-btn-padding': '10px 22px',
  '--ngrithms-btn-primary-bg': '#4f46e5',
  '--ngrithms-btn-primary-fg': '#ffffff',
  '--ngrithms-btn-primary-bg-hover': '#4338ca',
  '--ngrithms-btn-secondary-fg': '#4f46e5',
  '--ngrithms-btn-secondary-border': '#c7d2fe',
  '--ngrithms-btn-secondary-bg-hover': 'rgba(79, 70, 229, 0.08)',
  '--ngrithms-btn-ghost-fg': '#4f46e5',
  '--ngrithms-btn-ghost-fg-hover': '#1e1b4b',
  '--ngrithms-btn-ghost-text-decoration-hover': 'none',
  '--ngrithms-switch-on': '#4f46e5',
  '--ngrithms-badge-bg': '#4f46e5',
  '--ngrithms-badge-fg': '#ffffff',
  '--ngrithms-badge-border': 'transparent',
  '--ngrithms-badge-shadow': '0 8px 24px rgba(79, 70, 229, 0.35)',
};

const GATED_ITEMS = ['google_analytics', 'hotjar', 'meta_pixel', 'youtube'] as const;

const GA_MAPPING: GoogleConsentMapping = {
  google_analytics: 'analytics_storage',
  google_ads: ['ad_storage', 'ad_user_data', 'ad_personalization'],
};

@Component({
  selector: 'app-examples',
  standalone: true,
  imports: [IfConsentDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1 class="page-title">Examples</h1>
    <p class="page-subtitle">
      Interactive demos of every feature. The consent banner / badge mounted in the app shell
      reflects every change on this page in real time.
    </p>

    <aside class="stats">
      <div class="stats__row">
        <div class="stat">
          <span class="stat__label">decided</span>
          <span
            class="pill"
            [class.pill--granted]="consent.hasDecided()"
            [class.pill--pending]="!consent.hasDecided()"
          >
            {{ consent.hasDecided() ? 'yes' : 'no' }}
          </span>
        </div>
        <div class="stat">
          <span class="stat__label">banner</span>
          <span class="stat__value">{{ consent.bannerVisible() ? 'open' : 'closed' }}</span>
        </div>
        <div class="stat">
          <span class="stat__label">modal</span>
          <span class="stat__value">{{ consent.modalVisible() ? 'open' : 'closed' }}</span>
        </div>
        <div class="stat stat--actions">
          <button class="stat__btn" (click)="consent.acceptAll()">Accept all</button>
          <button class="stat__btn" (click)="consent.denyAll()">Deny</button>
          <button class="stat__btn" (click)="consent.open()">Re-open</button>
          <button class="stat__btn" (click)="consent.openModal()">Modal</button>
          <button class="stat__btn stat__btn--ghost" (click)="consent.reset()">Reset</button>
        </div>
      </div>
    </aside>

    @for (section of sections; track section.id) {
      <section class="example" [id]="section.id">
        <header class="example__head">
          <h2>{{ section.title }}</h2>
          <p>{{ section.blurb }}</p>
          <div class="tabs">
            <button
              class="tabs__btn"
              [class.tabs__btn--active]="tab(section.id) === 'preview'"
              (click)="setTab(section.id, 'preview')"
            >
              Preview
            </button>
            <button
              class="tabs__btn"
              [class.tabs__btn--active]="tab(section.id) === 'code'"
              (click)="setTab(section.id, 'code')"
            >
              Code
            </button>
          </div>
        </header>

        @if (tab(section.id) === 'preview') {
          <div class="example__preview">
            @switch (section.id) {
              @case ('default-ui') {
                <div class="preview-panel">
                  <p>
                    <strong>State signal:</strong>
                  </p>
                  <pre class="state-json"><code>{{ stateJson() }}</code></pre>
                  <p class="muted">
                    Use the buttons in the sticky panel above to drive the UI.
                  </p>
                </div>
              }
              @case ('if-consent') {
                <div class="preview-panel">
                  @for (key of gatedItems; track key) {
                    <div class="gate">
                      <code>{{ key }}</code>
                      <span>
                        <ng-container *ngrIfConsent="key; else off">
                          <span class="pill pill--granted">granted</span>
                        </ng-container>
                        <ng-template #off>
                          <span class="pill pill--denied">denied</span>
                        </ng-template>
                      </span>
                    </div>
                  }
                </div>
              }
              @case ('reactive-state') {
                <div class="preview-panel">
                  <p>
                    Per-item signals you can read directly in templates (no subscription
                    boilerplate):
                  </p>
                  <ul class="readouts">
                    <li>
                      <code>isGranted('google_analytics')()</code> →
                      <strong>{{ ga() }}</strong>
                    </li>
                    <li>
                      <code>isGranted('hotjar')()</code> →
                      <strong>{{ hotjar() }}</strong>
                    </li>
                    <li>
                      <code>hasDecided()</code> →
                      <strong>{{ consent.hasDecided() }}</strong>
                    </li>
                  </ul>
                  <p class="muted">
                    Or subscribe to <code>state$</code> / <code>item$(key)</code> for
                    RxJS-flavoured pipelines.
                  </p>
                </div>
              }
              @case ('script-loader') {
                <div class="preview-panel">
                  <p>
                    This demo doesn't load a real third-party script, so the preview is
                    conceptual. The service watches <code>item$(itemKey)</code> and injects /
                    removes a <code>&lt;script&gt;</code> element in lockstep.
                  </p>
                  <p class="muted">
                    Use this for Google Analytics, Hotjar, Mixpanel, Meta Pixel — anything that
                    ships a hosted <code>.js</code> file you'd otherwise paste into
                    <code>index.html</code>.
                  </p>
                </div>
              }
              @case ('theming') {
                <div class="preview-panel">
                  <p>Theme preset:</p>
                  <div class="theme-row">
                    @for (preset of themes; track preset) {
                      <button
                        type="button"
                        class="theme-btn"
                        [class.theme-btn--active]="activeTheme() === preset"
                        (click)="applyTheme(preset)"
                      >
                        {{ preset }}
                      </button>
                    }
                  </div>
                  <p>Brand makeover:</p>
                  <div class="theme-row">
                    <button
                      type="button"
                      class="theme-btn"
                      [class.theme-btn--active]="brandMakeover()"
                      (click)="toggleBrandMakeover()"
                    >
                      {{ brandMakeover() ? 'On — click to revert' : 'Apply brand makeover' }}
                    </button>
                  </div>
                  <p class="muted">
                    Click <button class="link-btn" (click)="consent.open()">re-open the banner</button>
                    or <button class="link-btn" (click)="consent.openModal()">the modal</button>
                    to see the changes propagate.
                  </p>
                </div>
              }
              @case ('headless') {
                <div class="preview-panel">
                  <p>
                    With <code>theme: 'none'</code> the library ships zero CSS. The components
                    still render — they just have no styling beyond browser defaults. Style
                    everything via the semantic class names:
                  </p>
                  <ul class="readouts">
                    <li><code>.ngr-consent-banner</code> — banner root</li>
                    <li><code>.ngr-consent-banner__title</code> — banner heading</li>
                    <li><code>.ngr-consent-banner__btn--primary</code> — accept-all</li>
                    <li><code>.ngr-consent-modal</code> — modal root</li>
                    <li><code>.ngr-consent-modal__switch</code> — per-item toggle</li>
                    <li><code>.ngr-consent-badge</code> — floating opener</li>
                  </ul>
                </div>
              }
              @case ('ga-consent-mode') {
                <div class="preview-panel">
                  <p>
                    A fake <code>gtag</code> is installed for this page. Toggle consent in the
                    banner (or via the panel above) and watch the most recent
                    <code>'consent', 'update'</code> payload:
                  </p>
                  <pre class="state-json"><code>{{ lastGtag() }}</code></pre>
                  <p>
                    Static preview of <code>consentToGoogleConsentObject()</code> for the current
                    state:
                  </p>
                  <pre class="state-json"><code>{{ currentGtagObject() }}</code></pre>
                </div>
              }
              @case ('custom-categories') {
                <div class="preview-panel">
                  <p>
                    The categories on this demo are built from presets, but in your app you can
                    mix presets with hand-picked items via <code>makeCategory()</code> — see the
                    Code tab.
                  </p>
                  <p class="muted">
                    <code>spec.key</code> must not be <code>'essential'</code> (reserved). Item
                    keys must be unique within the spec.
                  </p>
                </div>
              }
            }
          </div>
        } @else {
          <pre class="code"><code>{{ codeFor(section.id) }}</code></pre>
        }
      </section>
    }
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .page-title {
        margin: 0 0 6px;
        font-size: 34px;
        font-weight: 800;
        letter-spacing: -0.02em;
        color: var(--ink);
      }
      .page-subtitle {
        margin: 0 0 24px;
        color: var(--ink-soft);
        font-size: 16px;
      }
      .stats {
        position: sticky;
        top: 56px;
        z-index: 20;
        margin: 0 -4px 24px;
        padding: 12px 14px;
        background: rgba(255, 255, 255, 0.86);
        backdrop-filter: saturate(140%) blur(8px);
        -webkit-backdrop-filter: saturate(140%) blur(8px);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        box-shadow: var(--shadow-sm);
      }
      .stats__row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 18px;
        font-size: 13px;
      }
      .stat {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .stat--actions {
        margin-left: auto;
        display: inline-flex;
        gap: 6px;
        flex-wrap: wrap;
      }
      .stat__label {
        color: var(--ink-muted);
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      .stat__value {
        font-weight: 700;
        color: var(--ink);
      }
      .stat__btn {
        font: inherit;
        font-size: 12px;
        font-weight: 600;
        padding: 6px 10px;
        border-radius: var(--r-sm);
        border: 1px solid var(--border-strong);
        background: var(--surface);
        cursor: pointer;
        color: var(--ink);
      }
      .stat__btn:hover {
        background: var(--surface-muted);
      }
      .stat__btn--ghost {
        border-style: dashed;
        color: var(--ink-muted);
      }

      .pill {
        display: inline-block;
        padding: 3px 9px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .pill--granted {
        background: var(--status-granted-bg);
        color: var(--status-granted-fg);
      }
      .pill--denied {
        background: var(--status-denied-bg);
        color: var(--status-denied-fg);
      }
      .pill--pending {
        background: var(--status-pending-bg);
        color: var(--status-pending-fg);
      }

      .example {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        margin-bottom: 16px;
        box-shadow: var(--shadow-sm);
        overflow: hidden;
        scroll-margin-top: 140px;
      }
      .example__head {
        padding: 18px 22px 0;
      }
      .example__head h2 {
        margin: 0 0 6px;
        font-size: 17px;
        font-weight: 700;
        letter-spacing: -0.005em;
      }
      .example__head p {
        margin: 0 0 14px;
        color: var(--ink-soft);
        font-size: 13.5px;
        line-height: 1.55;
      }
      .tabs {
        display: inline-flex;
        gap: 0;
        border-bottom: 1px solid var(--border);
      }
      .tabs__btn {
        font: inherit;
        font-size: 12.5px;
        font-weight: 600;
        padding: 8px 14px;
        background: none;
        border: none;
        border-bottom: 2px solid transparent;
        margin-bottom: -1px;
        color: var(--ink-muted);
        cursor: pointer;
        transition: color 120ms ease, border-color 120ms ease;
      }
      .tabs__btn:hover {
        color: var(--ink);
      }
      .tabs__btn--active {
        color: var(--brand);
        border-bottom-color: var(--brand);
      }

      .example__preview {
        padding: 18px 22px 22px;
        background: var(--surface-muted);
        border-top: 1px solid var(--border);
      }
      .preview-panel {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-md);
        padding: 16px 18px;
        font-size: 13.5px;
        line-height: 1.55;
      }
      .preview-panel p {
        margin: 0 0 10px;
      }
      .preview-panel p:last-child {
        margin-bottom: 0;
      }
      .preview-panel .muted {
        color: var(--ink-muted);
        font-size: 12.5px;
      }
      .preview-panel code {
        background: var(--surface-muted);
        padding: 1px 6px;
        border-radius: 4px;
        font-size: 12px;
        border: 1px solid var(--border);
      }

      .gate {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 0;
        border-top: 1px solid var(--border);
      }
      .gate:first-child {
        border-top: 0;
        padding-top: 0;
      }
      .gate:last-child {
        padding-bottom: 0;
      }

      .readouts {
        margin: 0 0 10px;
        padding-left: 20px;
        line-height: 1.7;
        color: var(--ink-soft);
      }
      .readouts li {
        margin: 4px 0;
      }
      .readouts code {
        background: var(--brand-soft);
        color: var(--brand-ink);
        border-color: var(--brand-soft-strong);
        font-weight: 600;
      }

      .state-json {
        background: var(--surface-code);
        color: var(--surface-code-fg);
        padding: 14px 16px;
        border-radius: var(--r-sm);
        font-size: 12px;
        line-height: 1.55;
        overflow-x: auto;
        margin: 0 0 12px;
      }
      .state-json:last-child {
        margin-bottom: 0;
      }
      .state-json code {
        background: transparent;
        color: inherit;
        border: none;
        padding: 0;
        font-size: 12px;
      }

      .theme-row {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
        margin-bottom: 14px;
      }
      .theme-btn {
        font: inherit;
        font-size: 12.5px;
        font-weight: 500;
        padding: 7px 14px;
        border-radius: var(--r-sm);
        border: 1px solid var(--border-strong);
        background: var(--surface);
        cursor: pointer;
        color: var(--ink);
        text-transform: capitalize;
      }
      .theme-btn:hover {
        background: var(--surface-muted);
      }
      .theme-btn--active {
        background: var(--ink);
        color: #ffffff;
        border-color: var(--ink);
      }
      .link-btn {
        font: inherit;
        font-size: inherit;
        padding: 0;
        background: none;
        border: none;
        color: var(--brand);
        font-weight: 600;
        cursor: pointer;
        text-decoration: underline;
      }

      .code {
        margin: 0;
        padding: 18px 22px;
        background: var(--surface-code);
        color: var(--surface-code-fg);
        font-size: 13px;
        line-height: 1.6;
        overflow-x: auto;
        border-top: 1px solid var(--border);
      }
      .code code {
        font-family: var(--font-mono);
      }
    `,
  ],
})
export class ExamplesComponent {
  protected readonly consent = inject(ConsentService);
  protected readonly i18n = inject(LanguageService);
  protected readonly sections = SECTIONS;
  protected readonly gatedItems = GATED_ITEMS;
  protected readonly themes: readonly ThemePreset[] = ['default', 'dark', 'minimal', 'rounded'];

  private readonly document = inject(DOCUMENT);

  private readonly tabState = signal<Record<string, Tab>>(
    Object.fromEntries(SECTIONS.map((s) => [s.id, 'preview' as Tab])),
  );

  protected readonly activeTheme = signal<ThemePreset>('default');
  protected readonly brandMakeover = signal(false);
  protected readonly lastGtag = signal<string>('(awaiting first consent change)');

  protected readonly ga = this.consent.isGranted('google_analytics');
  protected readonly hotjar = this.consent.isGranted('hotjar');

  protected readonly tab = (id: string): Tab => this.tabState()[id] ?? 'preview';

  protected setTab(id: string, t: Tab): void {
    this.tabState.update((s) => ({ ...s, [id]: t }));
  }

  protected stateJson(): string {
    return JSON.stringify(this.consent.state(), null, 2);
  }

  protected currentGtagObject(): string {
    const obj = consentToGoogleConsentObject(this.consent.state(), GA_MAPPING);
    return JSON.stringify(obj, null, 2);
  }

  protected applyTheme(theme: ThemePreset): void {
    this.activeTheme.set(theme);
    this.clearThemeOverrides();
    const root = this.document.documentElement;
    for (const [property, value] of Object.entries(THEME_OVERRIDES[theme])) {
      root.style.setProperty(property, value);
    }
  }

  protected toggleBrandMakeover(): void {
    const next = !this.brandMakeover();
    this.brandMakeover.set(next);
    const root = this.document.documentElement;
    if (next) {
      for (const [property, value] of Object.entries(BRAND_MAKEOVER_VARS)) {
        root.style.setProperty(property, value);
      }
    } else {
      for (const property of Object.keys(BRAND_MAKEOVER_VARS)) {
        root.style.removeProperty(property);
      }
    }
  }

  protected codeFor(id: string): string {
    switch (id) {
      case 'default-ui':
        return CODE_DEFAULT_UI;
      case 'if-consent':
        return CODE_IF_CONSENT;
      case 'reactive-state':
        return CODE_REACTIVE_STATE;
      case 'script-loader':
        return CODE_SCRIPT_LOADER;
      case 'theming':
        return CODE_THEMING;
      case 'headless':
        return CODE_HEADLESS;
      case 'ga-consent-mode':
        return CODE_GA;
      case 'custom-categories':
        return CODE_CUSTOM_CATEGORIES;
      default:
        return '';
    }
  }

  constructor() {
    const destroyRef = inject(DestroyRef);

    const originalGtag = typeof window !== 'undefined' ? window.gtag : undefined;
    if (typeof window !== 'undefined') {
      window.gtag = (...args: unknown[]) => {
        if (args[0] === 'consent' && args[1] === 'update') {
          this.lastGtag.set(JSON.stringify(args[2], null, 2));
        }
      };
    }

    const teardownGa = applyGoogleConsentMode(this.consent, {
      mapping: GA_MAPPING,
      defaults: {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      },
    });

    destroyRef.onDestroy(() => {
      teardownGa();
      if (typeof window !== 'undefined') {
        window.gtag = originalGtag;
      }
      this.clearThemeOverrides();
      this.clearBrandMakeoverIfActive();
    });
  }

  private clearThemeOverrides(): void {
    const root = this.document.documentElement;
    const allKeys = new Set<string>();
    for (const overrides of Object.values(THEME_OVERRIDES)) {
      for (const key of Object.keys(overrides)) allKeys.add(key);
    }
    for (const key of allKeys) root.style.removeProperty(key);
  }

  private clearBrandMakeoverIfActive(): void {
    if (!this.brandMakeover()) return;
    const root = this.document.documentElement;
    for (const property of Object.keys(BRAND_MAKEOVER_VARS)) {
      root.style.removeProperty(property);
    }
  }
}
