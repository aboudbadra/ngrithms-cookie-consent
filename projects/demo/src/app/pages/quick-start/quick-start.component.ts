import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

const CODE_PROVIDE = `// app.config.ts
import { ApplicationConfig } from '@angular/core';
import {
  provideCookieConsent,
  ANALYTICS_PRESET,
  MARKETING_PRESET,
} from '@ngrithms/cookie-consent';

export const appConfig: ApplicationConfig = {
  providers: [
    provideCookieConsent({
      privacyPolicyUrl: '/privacy',
      categories: [ANALYTICS_PRESET, MARKETING_PRESET],
    }),
  ],
};`;

const CODE_COMPONENTS = `// app.component.ts
import { Component } from '@angular/core';
import {
  ConsentBannerComponent,
  ConsentBadgeComponent,
  IfConsentDirective,
} from '@ngrithms/cookie-consent';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ConsentBannerComponent, ConsentBadgeComponent, IfConsentDirective],
  templateUrl: './app.component.html',
})
export class AppComponent {}`;

const CODE_HTML = `<!-- app.component.html -->
<ngr-consent-banner></ngr-consent-banner>
<ngr-consent-badge></ngr-consent-badge>

<!-- Reactive gating: only rendered when the user grants this item -->
<div *ngrIfConsent="'google_analytics'">
  <iframe src="..."></iframe>
</div>`;

const CODE_THEME = `/* src/styles.scss — pick a theme (or skip for headless) */
@import '@ngrithms/cookie-consent/themes/default.css';

/* Other options:
 *   themes/dark.css
 *   themes/minimal.css
 *   themes/rounded.css
 */`;

@Component({
  selector: 'app-quick-start',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1 class="page-title">Quick Start</h1>
    <p class="page-subtitle">Working consent banner in 60 seconds.</p>

    <section class="step">
      <h2><span class="step__num">1</span> Install</h2>
      <pre class="code"><code>npm install &#64;ngrithms/cookie-consent</code></pre>
      <p class="step__note">
        Peer-compatible with Angular <code>&gt;=17.2.0 &lt;22.0.0</code>. No runtime dependencies.
      </p>
    </section>

    <section class="step">
      <h2><span class="step__num">2</span> Register the provider</h2>
      <p>
        Call <code>provideCookieConsent()</code> once in your <code>ApplicationConfig</code>.
        Pass <code>categories</code> — every other field has a sensible default.
      </p>
      <pre class="code"><code>{{ codeProvide }}</code></pre>
      <p class="step__note">
        Presets (<code>ANALYTICS_PRESET</code>, <code>MARKETING_PRESET</code>, …) are convenient
        bundles of <code>CookieItem</code>s. Build your own with <code>makeCategory(spec)</code>
        — see <a routerLink="/examples" fragment="custom-categories">Examples → Custom categories</a>.
      </p>
    </section>

    <section class="step">
      <h2><span class="step__num">3</span> Drop in the components</h2>
      <p>
        Import the standalone consent components once at your app shell. The banner shows until
        the user has decided; the badge is the floating reopener.
      </p>
      <pre class="code"><code>{{ codeComponents }}</code></pre>
      <pre class="code"><code>{{ codeHtml }}</code></pre>
      <p class="step__note">
        <code>*ngrIfConsent</code> mounts content reactively per <code>CookieItem.key</code>.
        Use it for any side-effect-heavy element that must respect consent (iframes, embeds,
        analytics SDKs, …).
      </p>
    </section>

    <section class="step">
      <h2><span class="step__num">4</span> Pick a theme</h2>
      <p>
        Import one CSS file in your global styles. Four built-in themes — or set
        <code>theme: 'none'</code> for headless mode.
      </p>
      <pre class="code"><code>{{ codeTheme }}</code></pre>
      <p class="step__note">
        Every visual aspect is overridable via <code>--ngrithms-*</code> CSS custom properties.
        See <a routerLink="/examples" fragment="theming">Examples → Theme switching</a>.
      </p>
    </section>

    <section class="next">
      <h2>That's it.</h2>
      <p>From here, dig into:</p>
      <ul>
        <li>
          <a routerLink="/examples">Examples</a> — interactive demos of every feature
          (theming, script loader, headless, Google Consent Mode, …).
        </li>
        <li>
          <a routerLink="/api">API</a> — reference tables for every option, directive input,
          and service member.
        </li>
      </ul>
    </section>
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
        margin: 0 0 36px;
        color: var(--ink-soft);
        font-size: 16px;
      }
      .step {
        position: relative;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        padding: 22px 24px;
        margin-bottom: 16px;
        box-shadow: var(--shadow-sm);
        transition: box-shadow 160ms ease;
      }
      .step:hover {
        box-shadow: var(--shadow-md);
      }
      .step h2 {
        margin: 0 0 14px;
        font-size: 17px;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 12px;
        letter-spacing: -0.005em;
      }
      .step__num {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 999px;
        background: var(--brand);
        color: #ffffff;
        font-size: 13px;
        font-weight: 700;
        box-shadow: 0 0 0 4px var(--brand-soft);
      }
      .step p {
        margin: 0 0 12px;
        color: var(--ink-soft);
        line-height: 1.55;
      }
      .step__note {
        margin: 14px 0 0;
        padding: 12px 14px;
        background: var(--surface-muted);
        border-left: 3px solid var(--brand-soft-strong);
        border-radius: var(--r-sm);
        font-size: 13px;
        color: var(--ink-soft);
      }
      .step__note code {
        background: var(--surface);
        padding: 1px 6px;
        border-radius: 4px;
        font-size: 12px;
        border: 1px solid var(--border);
      }
      .code {
        background: var(--surface-code);
        color: var(--surface-code-fg);
        padding: 18px 20px;
        border-radius: var(--r-md);
        font-size: 13px;
        line-height: 1.6;
        overflow-x: auto;
        margin: 0 0 12px;
        box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.04);
      }
      .code:last-of-type {
        margin-bottom: 0;
      }
      .code code {
        font-family: var(--font-mono);
      }
      .next {
        background: linear-gradient(135deg, var(--brand-soft) 0%, rgba(99, 102, 241, 0.06) 100%);
        border: 1px solid var(--brand-soft-strong);
        border-radius: var(--r-lg);
        padding: 24px;
        margin-top: 28px;
      }
      .next h2 {
        margin: 0 0 8px;
        font-size: 18px;
        letter-spacing: -0.005em;
      }
      .next ul {
        margin: 12px 0 0;
        padding-left: 0;
        list-style: none;
      }
      .next li {
        margin: 8px 0;
        line-height: 1.5;
        padding-left: 22px;
        position: relative;
      }
      .next li::before {
        content: '→';
        position: absolute;
        left: 0;
        color: var(--brand);
        font-weight: 700;
      }
      .next a {
        color: var(--brand);
        font-weight: 600;
      }
    `,
  ],
})
export class QuickStartComponent {
  protected readonly codeProvide = CODE_PROVIDE;
  protected readonly codeComponents = CODE_COMPONENTS;
  protected readonly codeHtml = CODE_HTML;
  protected readonly codeTheme = CODE_THEME;
}
