import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-api',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1 class="page-title">API reference</h1>
    <p class="page-subtitle">Every public option, input, signal, and method.</p>

    <!-- provideCookieConsent -->
    <section class="api-section" id="provide-cookie-consent">
      <h2>provideCookieConsent(config)</h2>
      <p>
        Registers the library. Call once in your <code>ApplicationConfig.providers</code>. Only
        <code>categories</code> is required — every other field has a sensible default.
      </p>
      <div class="table-wrap">
        <table class="api-table">
          <thead>
            <tr>
              <th>Option</th>
              <th>Type</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>categories</code></td>
              <td><code>Category[]</code></td>
              <td>—</td>
              <td>
                User-defined consent categories. Required. Use bundled presets
                (<code>ANALYTICS_PRESET</code>, …) or build your own with
                <code>makeCategory(spec)</code>.
              </td>
            </tr>
            <tr>
              <td><code>essential</code></td>
              <td><code>Partial&lt;Category&gt;</code></td>
              <td>—</td>
              <td>Override the implicit essential category (label, description, items).</td>
            </tr>
            <tr>
              <td><code>privacyPolicyUrl</code></td>
              <td><code>string | TranslatableString</code></td>
              <td>—</td>
              <td>Privacy policy URL. Linked in the banner footer.</td>
            </tr>
            <tr>
              <td><code>imprintUrl</code></td>
              <td><code>string | TranslatableString</code></td>
              <td>—</td>
              <td>Imprint / legal notice URL.</td>
            </tr>
            <tr>
              <td><code>position</code></td>
              <td><code>ConsentPosition</code></td>
              <td><code>'bottom-bar'</code></td>
              <td>
                Banner/modal position. One of <code>'bottom-bar' | 'top-bar' | 'bottom-left'
                | 'bottom-right' | 'top-left' | 'top-right' | 'modal'</code>.
              </td>
            </tr>
            <tr>
              <td><code>theme</code></td>
              <td><code>ThemeName</code></td>
              <td><code>'default'</code></td>
              <td>
                One of <code>'default' | 'dark' | 'minimal' | 'rounded' | 'none'</code>. Set
                <code>'none'</code> for headless.
              </td>
            </tr>
            <tr>
              <td><code>customClass</code></td>
              <td><code>string</code></td>
              <td>—</td>
              <td>Class applied to the banner/modal root for BYO styling.</td>
            </tr>
            <tr>
              <td><code>showBadgeOpener</code></td>
              <td><code>boolean</code></td>
              <td><code>true</code></td>
              <td>Show the floating re-open badge once the user has decided.</td>
            </tr>
            <tr>
              <td><code>badgePosition</code></td>
              <td><code>BadgePosition</code></td>
              <td><code>'left-bottom'</code></td>
              <td>
                Badge corner: <code>'left-top' | 'right-top' | 'left-bottom' | 'right-bottom'</code>.
              </td>
            </tr>
            <tr>
              <td><code>customOpenerClass</code></td>
              <td><code>string</code></td>
              <td>—</td>
              <td>Class applied to the badge for BYO styling.</td>
            </tr>
            <tr>
              <td><code>defaultLanguage</code></td>
              <td><code>string</code></td>
              <td><code>'en'</code></td>
              <td>Default language code.</td>
            </tr>
            <tr>
              <td><code>availableLanguages</code></td>
              <td><code>string[]</code></td>
              <td><code>['en']</code></td>
              <td>Available language codes the switcher offers.</td>
            </tr>
            <tr>
              <td><code>showLanguageSwitcher</code></td>
              <td><code>boolean</code></td>
              <td>Auto</td>
              <td>Auto-true when <code>availableLanguages.length &gt; 1</code>.</td>
            </tr>
            <tr>
              <td><code>customLanguages</code></td>
              <td><code>Record&lt;string, LanguagePack&gt;</code></td>
              <td>—</td>
              <td>BYO translations or override individual keys.</td>
            </tr>
            <tr>
              <td><code>cookiePrefix</code></td>
              <td><code>string</code></td>
              <td><code>'ngrithms_consent_'</code></td>
              <td>Cookie name prefix for persisted state.</td>
            </tr>
            <tr>
              <td><code>cookieExpiryDays</code></td>
              <td><code>number</code></td>
              <td><code>365</code></td>
              <td>How long the consent decision persists.</td>
            </tr>
            <tr>
              <td><code>showCookieDetails</code></td>
              <td><code>boolean</code></td>
              <td><code>true</code></td>
              <td>Show the "View details" toggle in the modal.</td>
            </tr>
            <tr>
              <td><code>hideDeny</code></td>
              <td><code>boolean</code></td>
              <td><code>false</code></td>
              <td>Hide the "Deny" button (only "Accept all" / "Customise" remain).</td>
            </tr>
            <tr>
              <td><code>hideImprint</code></td>
              <td><code>boolean</code></td>
              <td><code>false</code></td>
              <td>Hide the imprint link in the footer.</td>
            </tr>
            <tr>
              <td><code>excludeRoutes</code></td>
              <td><code>string[]</code></td>
              <td>—</td>
              <td>Routes on which the banner should never appear.</td>
            </tr>
            <tr>
              <td><code>version</code></td>
              <td><code>number</code></td>
              <td><code>1</code></td>
              <td>Bump to force a re-prompt of users who have already decided.</td>
            </tr>
            <tr>
              <td><code>schemaVersion</code></td>
              <td><code>number</code></td>
              <td><code>1</code></td>
              <td>
                Storage schema version. Bump when you rename <code>CookieItem.key</code> values.
                Mismatched stored state is routed through <code>migrate</code> if configured.
              </td>
            </tr>
            <tr>
              <td><code>migrate</code></td>
              <td><code>(stored) =&gt; ConsentState | null</code></td>
              <td>—</td>
              <td>Optional migration hook. Return <code>null</code> to discard and re-prompt.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- ConsentService -->
    <section class="api-section" id="consent-service">
      <h2>ConsentService</h2>
      <p>Injectable at root. Signal-based consent state with imperative controls.</p>

      <h3>Signals</h3>
      <div class="table-wrap">
        <table class="api-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Type</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>state</code></td>
              <td><code>Signal&lt;ConsentState | null&gt;</code></td>
              <td>Current persisted state, or <code>null</code> if the user has not yet decided.</td>
            </tr>
            <tr>
              <td><code>hasDecided</code></td>
              <td><code>Signal&lt;boolean&gt;</code></td>
              <td>Convenience — true once the user has decided.</td>
            </tr>
            <tr>
              <td><code>bannerVisible</code></td>
              <td><code>Signal&lt;boolean&gt;</code></td>
              <td>Is the main consent banner showing?</td>
            </tr>
            <tr>
              <td><code>modalVisible</code></td>
              <td><code>Signal&lt;boolean&gt;</code></td>
              <td>Is the detailed customisation modal showing?</td>
            </tr>
            <tr>
              <td><code>state$</code></td>
              <td><code>Observable&lt;ConsentState | null&gt;</code></td>
              <td>Observable bridge for RxJS-flavoured consumers.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Methods</h3>
      <div class="table-wrap">
        <table class="api-table">
          <thead>
            <tr>
              <th>Method</th>
              <th>Returns</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>isGranted(itemKey)</code></td>
              <td><code>Signal&lt;boolean&gt;</code></td>
              <td>Reactive per-item check. Always <code>true</code> for essential items.</td>
            </tr>
            <tr>
              <td><code>item$(itemKey)</code></td>
              <td><code>Observable&lt;boolean&gt;</code></td>
              <td>Observable per-item check, callable from anywhere.</td>
            </tr>
            <tr>
              <td><code>accept(itemKeys)</code></td>
              <td><code>void</code></td>
              <td>Accept the listed items (plus essential implicit). Persists immediately.</td>
            </tr>
            <tr>
              <td><code>acceptAll()</code></td>
              <td><code>void</code></td>
              <td>Accept every item across every category.</td>
            </tr>
            <tr>
              <td><code>denyAll()</code></td>
              <td><code>void</code></td>
              <td>Deny everything except essential items.</td>
            </tr>
            <tr>
              <td><code>open()</code></td>
              <td><code>void</code></td>
              <td>Re-open the consent banner.</td>
            </tr>
            <tr>
              <td><code>close()</code></td>
              <td><code>void</code></td>
              <td>Close the banner without saving.</td>
            </tr>
            <tr>
              <td><code>openModal()</code> / <code>closeModal()</code></td>
              <td><code>void</code></td>
              <td>Toggle the detailed customisation modal.</td>
            </tr>
            <tr>
              <td><code>reset()</code></td>
              <td><code>void</code></td>
              <td>Clear persisted decision. Useful for "withdraw consent" flows.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- *ngrIfConsent -->
    <section class="api-section" id="if-consent">
      <h2>*ngrIfConsent — directive</h2>
      <p>
        Structural directive. Renders its template only while the named
        <code>CookieItem.key</code> is granted.
      </p>
      <div class="table-wrap">
        <table class="api-table">
          <thead>
            <tr>
              <th>Input</th>
              <th>Type</th>
              <th>Required</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>ngrIfConsent</code></td>
              <td><code>string</code></td>
              <td>Yes</td>
              <td>
                The <code>CookieItem.key</code> to gate on. Example:
                <code>*ngrIfConsent="'google_analytics'"</code>.
              </td>
            </tr>
            <tr>
              <td><code>ngrIfConsentElse</code></td>
              <td><code>TemplateRef&lt;unknown&gt; | null</code></td>
              <td>—</td>
              <td>
                Optional template to render while consent is not granted. Example:
                <code>*ngrIfConsent="'ga'; else placeholder"</code>.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- ScriptLoaderService -->
    <section class="api-section" id="script-loader">
      <h2>ScriptLoaderService</h2>
      <p>
        Injectable at root. Defers third-party <code>&lt;script&gt;</code> injection until the
        user grants consent for a given <code>CookieItem</code>. Removes the script element on
        revoke (note: cannot undo side effects on <code>window</code>).
      </p>
      <h3>load(options)</h3>
      <div class="table-wrap">
        <table class="api-table">
          <thead>
            <tr>
              <th>Option</th>
              <th>Type</th>
              <th>Required</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>itemKey</code></td>
              <td><code>string</code></td>
              <td>Yes</td>
              <td><code>CookieItem.key</code> that must be granted before the script loads.</td>
            </tr>
            <tr>
              <td><code>src</code></td>
              <td><code>string</code></td>
              <td>—</td>
              <td>URL of the script.</td>
            </tr>
            <tr>
              <td><code>inline</code></td>
              <td><code>string</code></td>
              <td>—</td>
              <td>Inline script body (used when <code>src</code> is omitted).</td>
            </tr>
            <tr>
              <td><code>attrs</code></td>
              <td><code>Record&lt;string, string | boolean&gt;</code></td>
              <td>—</td>
              <td>
                <code>&lt;script&gt;</code> attributes (e.g. <code>async</code>,
                <code>defer</code>, <code>data-*</code>).
              </td>
            </tr>
            <tr>
              <td><code>onLoad</code></td>
              <td><code>() =&gt; void</code></td>
              <td>—</td>
              <td>Called once the script has loaded.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Google Consent Mode -->
    <section class="api-section" id="google-consent-mode">
      <h2>applyGoogleConsentMode(consent, options)</h2>
      <p>
        Forwards consent decisions to <code>gtag('consent', 'update', ...)</code> automatically.
        Sets defaults on init, then re-runs whenever consent changes. Returns a teardown
        function.
      </p>
      <div class="table-wrap">
        <table class="api-table">
          <thead>
            <tr>
              <th>Option</th>
              <th>Type</th>
              <th>Required</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>mapping</code></td>
              <td><code>GoogleConsentMapping</code></td>
              <td>Yes</td>
              <td>
                Maps your <code>CookieItem.key</code>s to one or many Google consent types
                (<code>'analytics_storage'</code>, <code>'ad_storage'</code>, …).
              </td>
            </tr>
            <tr>
              <td><code>defaults</code></td>
              <td><code>Partial&lt;GoogleConsentObject&gt;</code></td>
              <td>—</td>
              <td>
                Initial values applied on init via <code>gtag('consent', 'default', ...)</code>.
                Typically all <code>'denied'</code> for EU users.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Components -->
    <section class="api-section" id="components">
      <h2>Components</h2>
      <div class="table-wrap">
        <table class="api-table">
          <thead>
            <tr>
              <th>Component</th>
              <th>Selector</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>ConsentBannerComponent</code></td>
              <td><code>&lt;ngr-consent-banner&gt;</code></td>
              <td>The first-touch consent banner. Auto-hides once the user has decided.</td>
            </tr>
            <tr>
              <td><code>ConsentModalComponent</code></td>
              <td><code>&lt;ngr-consent-modal&gt;</code></td>
              <td>Detailed customisation modal. Toggled via <code>openModal()</code>.</td>
            </tr>
            <tr>
              <td><code>ConsentBadgeComponent</code></td>
              <td><code>&lt;ngr-consent-badge&gt;</code></td>
              <td>Floating reopener that appears once the user has decided.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Presets + items -->
    <section class="api-section" id="presets">
      <h2>Presets & items</h2>
      <p>
        Bundled <code>Category</code>s and individual <code>CookieItem</code>s ready to import.
        Use presets for the fastest set-up; pick individual items when you want a hand-tailored
        category.
      </p>
      <h3>Presets</h3>
      <ul class="list">
        <li><code>ANALYTICS_PRESET</code> — Google Analytics, Hotjar, Mixpanel, …</li>
        <li><code>MARKETING_PRESET</code> — Meta Pixel, Mailchimp, HubSpot, …</li>
        <li><code>ADVERTISING_PRESET</code> — Google Ads, LinkedIn Insight, …</li>
        <li><code>FUNCTIONAL_PRESET</code> — Intercom, Drift, Zendesk Chat, …</li>
        <li><code>SOCIAL_PRESET</code> — YouTube, Twitter, …</li>
      </ul>
      <h3>makeCategory(spec)</h3>
      <p>
        Build a category from hand-picked items. <code>spec.key</code> must not be
        <code>'essential'</code> (reserved); item keys must be unique within the spec.
      </p>
      <pre class="code"><code>{{ codeMakeCategory }}</code></pre>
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
      .api-section {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        padding: 24px 26px;
        margin-bottom: 18px;
        box-shadow: var(--shadow-sm);
        scroll-margin-top: 80px;
      }
      .api-section h2 {
        margin: 0 0 6px;
        font-size: 20px;
        font-weight: 700;
        letter-spacing: -0.01em;
        color: var(--ink);
      }
      .api-section h3 {
        margin: 22px 0 10px;
        font-size: 11px;
        font-weight: 700;
        color: var(--ink-muted);
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      .api-section p {
        margin: 0 0 14px;
        color: var(--ink-soft);
        line-height: 1.6;
      }
      .list {
        margin: 0 0 14px;
        padding-left: 20px;
        color: var(--ink-soft);
        line-height: 1.7;
      }
      .list code {
        background: var(--brand-soft);
        color: var(--brand-ink);
        padding: 1px 6px;
        border-radius: 4px;
        font-weight: 600;
        font-size: 12px;
      }
      .table-wrap {
        overflow-x: auto;
        margin: 10px 0;
        border: 1px solid var(--border);
        border-radius: var(--r-md);
      }
      .api-table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0;
        font-size: 13px;
        background: var(--surface);
      }
      .api-table th,
      .api-table td {
        text-align: left;
        padding: 11px 14px;
        vertical-align: top;
        line-height: 1.5;
      }
      .api-table thead th {
        background: var(--surface-muted);
        color: var(--ink-muted);
        font-weight: 600;
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        border-bottom: 1px solid var(--border);
      }
      .api-table tbody tr:not(:last-child) td {
        border-bottom: 1px solid var(--border);
      }
      .api-table tbody tr:hover {
        background: var(--surface-muted);
      }
      .api-table td:nth-child(2),
      .api-table td:nth-child(3) {
        white-space: nowrap;
      }
      .api-table td:first-child code {
        background: var(--brand-soft);
        color: var(--brand-ink);
        border: none;
        font-weight: 600;
      }
      code {
        background: var(--surface-muted);
        padding: 1.5px 6px;
        border-radius: 4px;
        font-size: 12px;
        font-family: var(--font-mono);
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
        margin: 0;
      }
      .code code {
        background: transparent;
        color: inherit;
        padding: 0;
        border: none;
        font-size: 13px;
      }
    `,
  ],
})
export class ApiComponent {
  protected readonly codeMakeCategory = `import {
  makeCategory,
  GOOGLE_ANALYTICS,
  HOTJAR,
} from '@ngrithms/cookie-consent';

const customAnalytics = makeCategory({
  key: 'analytics',
  name: 'Analytics',
  description: 'Help us understand which features matter most.',
  items: [GOOGLE_ANALYTICS, HOTJAR],
});

provideCookieConsent({
  categories: [customAnalytics],
});`;
}
