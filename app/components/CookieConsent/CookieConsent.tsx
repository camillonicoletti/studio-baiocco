'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useState, useSyncExternalStore } from 'react';
import './CookieConsent.css';

const GA_ID = 'G-CYV9H8KELB';
const STORAGE_KEY = 'cookie-consent';
const OPEN_EVENT = 'open-cookie-settings';
const CHANGE_EVENT = 'cookie-consent-change';

type Consent = 'granted' | 'denied' | null;

/** Riapre il banner (usato dal pulsante nella Privacy Policy). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function readConsent(): Consent {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

/** Cancella i cookie di Google Analytics (_ga, _ga_*) quando il consenso viene revocato. */
function deleteAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((name) => name.startsWith('_ga'))
    .forEach((name) => {
      domains.forEach((domain) => {
        document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`;
      });
    });
}

/** Notifica i componenti quando la scelta cambia (anche da un'altra scheda, via evento "storage"). */
function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export default function CookieConsent() {
  // Sul server la scelta non è nota: niente banner né script finché il client non legge localStorage.
  const consent = useSyncExternalStore<Consent | 'unknown'>(subscribe, readConsent, () => 'unknown');
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setSettingsOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  // Senza consenso non devono restare cookie di Analytics da visite precedenti.
  useEffect(() => {
    if (consent === null || consent === 'denied') deleteAnalyticsCookies();
  }, [consent]);

  const open = consent === null || settingsOpen;

  const choose = (value: 'granted' | 'denied') => {
    const revoked = consent === 'granted' && value === 'denied';
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* storage non disponibile: il banner si ripresenterà alla prossima visita */
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
    setSettingsOpen(false);
    if (revoked) {
      // Google Analytics è già caricato: lo disattiviamo (flag ufficiale di opt-out),
      // puliamo i cookie e ricarichiamo la pagina senza lo script.
      (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = true;
      deleteAnalyticsCookies();
      window.location.reload();
    }
  };

  return (
    <>
      {consent === 'granted' && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `}
          </Script>
        </>
      )}

      {open && (
        <div className="cookie-banner" role="dialog" aria-modal="false" aria-labelledby="cookie-banner-title">
          <div className="cookie-banner__text">
            <p id="cookie-banner-title" className="cookie-banner__title">Questo sito usa i cookie</p>
            <p>
              Usiamo cookie tecnici, necessari al funzionamento del sito, e, solo con il tuo consenso,
              cookie analitici di Google Analytics per capire come viene utilizzato. Puoi cambiare
              scelta in qualsiasi momento dalla <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </div>
          <div className="cookie-banner__actions">
            <button
              type="button"
              className="cookie-banner__btn cookie-banner__btn--secondary"
              onClick={() => choose('denied')}
            >
              Rifiuta
            </button>
            <button
              type="button"
              className="cookie-banner__btn cookie-banner__btn--primary"
              onClick={() => choose('granted')}
            >
              Accetta
            </button>
          </div>
        </div>
      )}
    </>
  );
}
