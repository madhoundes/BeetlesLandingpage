import * as CookieConsent from 'vanilla-cookieconsent'
import 'vanilla-cookieconsent/dist/cookieconsent.css'
import '../consent.css'

/**
 * Cookie consent (vanilla-cookieconsent, MIT). The site currently sets no
 * cookies and loads no third-party services. This layer makes sure that stays
 * true until the visitor decides otherwise:
 *
 *  - "necessary" is always on. The only thing it stores is the visitor's own
 *    consent choice (cookie "cc_cookie"), written after they choose.
 *  - "analytics" and "marketing" are off by default and never loaded
 *    before consent. To add a service, register it with onCategory() below
 *    and describe it in the preferences text. Do not add a script tag.
 */
export type ConsentCategory = 'analytics' | 'marketing'

const loaders: Record<ConsentCategory, Array<() => void>> = { analytics: [], marketing: [] }
const loaded = new Set<() => void>()

function runLoaders() {
  ;(Object.keys(loaders) as ConsentCategory[]).forEach((category) => {
    if (!CookieConsent.acceptedCategory(category)) return
    loaders[category].forEach((load) => {
      if (loaded.has(load)) return
      loaded.add(load)
      load()
    })
  })
}

/** Run `load` once the visitor has accepted `category` (now, or on a later visit). */
export function onCategory(category: ConsentCategory, load: () => void) {
  loaders[category].push(load)
  if (CookieConsent.validConsent()) runLoaders()
}

/**
 * WCAG 2.4.11 Focus Not Obscured: while the banner is open, scroll any focused
 * control that sits underneath it up into the clear. Browsers will not do this
 * for elements that are already on screen.
 */
function keepFocusClearOfBanner(event: FocusEvent) {
  const target = event.target instanceof HTMLElement ? event.target : null
  if (!target || target.closest('#cc-main') || !document.documentElement.classList.contains('show--consent')) return
  // Wait until the browser's own focus scroll (often smooth) has stopped, then correct once.
  let last = window.scrollY
  let stable = 0
  let ticks = 0
  const poll = window.setInterval(() => {
    ticks += 1
    stable = window.scrollY === last ? stable + 1 : 0
    last = window.scrollY
    if (stable < 3 && ticks < 40) return
    window.clearInterval(poll)
    const banner = document.querySelector<HTMLElement>('#cc-main .cm')
    if (!banner || document.activeElement !== target) return
    const b = banner.getBoundingClientRect()
    const t = target.getBoundingClientRect()
    const sharesColumns = t.right > b.left && t.left < b.right
    if (sharesColumns && t.bottom > b.top - 8 && t.top < b.bottom) {
      window.scrollBy({ top: t.bottom - b.top + 16, behavior: 'instant' })
    }
  }, 100)
}

export function openCookieSettings() {
  CookieConsent.showPreferences()
}

export function initConsent() {
  document.addEventListener('focusin', keepFocusClearOfBanner)
  void CookieConsent.run({
    revision: 1,
    autoClearCookies: true,
    hideFromBots: true,
    disablePageInteraction: false,
    guiOptions: {
      consentModal: { layout: 'box', position: 'bottom right', equalWeightButtons: true, flipButtons: false },
      preferencesModal: { layout: 'box', equalWeightButtons: true, flipButtons: false },
    },
    categories: {
      necessary: { enabled: true, readOnly: true },
      analytics: { autoClear: { cookies: [{ name: /^_ga/ }, { name: '_gid' }] } },
      marketing: {},
    },
    onConsent: runLoaders,
    onChange: runLoaders,
    language: {
      default: 'en',
      translations: {
        en: {
          consentModal: {
            label: 'Cookie consent',
            title: 'Your privacy choices',
            description:
              'We use only the cookies needed to run this site. Optional analytics and marketing cookies stay off unless you allow them. <a href="/cookies">Cookie Policy</a> · <a href="/privacy">Privacy Policy</a>',
            acceptAllBtn: 'Accept all',
            acceptNecessaryBtn: 'Reject non-essential',
            showPreferencesBtn: 'Manage preferences',
          },
          preferencesModal: {
            title: 'Cookie preferences',
            acceptAllBtn: 'Accept all',
            acceptNecessaryBtn: 'Reject non-essential',
            savePreferencesBtn: 'Save my choices',
            closeIconLabel: 'Close preferences',
            serviceCounterLabel: 'service|services',
            sections: [
              {
                title: 'How we use cookies',
                description:
                  'Choose which optional cookies you allow. Strictly necessary cookies cannot be switched off. See our <a href="/cookies">Cookie Policy</a> and <a href="/privacy">Privacy Policy</a> for details.',
              },
              {
                title: 'Strictly necessary',
                description:
                  'Keep the site working and remember your cookie choice. They do not track you across sites.',
                linkedCategory: 'necessary',
              },
              {
                title: 'Analytics',
                description:
                  'Help us understand how the site is used so we can improve it. Nothing in this category is loaded at the moment.',
                linkedCategory: 'analytics',
              },
              {
                title: 'Marketing',
                description:
                  'Used to measure and personalise advertising. Nothing in this category is loaded at the moment.',
                linkedCategory: 'marketing',
              },
            ],
          },
        },
      },
    },
  })
}
