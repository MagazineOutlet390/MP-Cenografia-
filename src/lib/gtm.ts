/**
 * Utilitário centralizado de rastreamento do Google Tag Manager (GTM-5CDLZ6V3).
 * Dispara eventos padronizados para o window.dataLayer sem envio de dados pessoais (PII).
 */

export type WhatsAppButtonLocation =
  | 'hero'
  | 'header'
  | 'flutuante'
  | 'localizacao'
  | 'footer'
  | 'contato'
  | 'conteudo';

interface WaTrackingState {
  trackedEvents: WeakSet<Event>;
  lastByElement: WeakMap<Element, number>;
  bound: boolean;
}

declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown>>;
    __mpGtmWaState?: WaTrackingState;
  }
}

function getWaTrackingState(): WaTrackingState | null {
  if (typeof window === 'undefined') {
    return null;
  }
  if (!window.__mpGtmWaState) {
    window.__mpGtmWaState = {
      trackedEvents: new WeakSet<Event>(),
      lastByElement: new WeakMap<Element, number>(),
      bound: false,
    };
  }
  return window.__mpGtmWaState;
}

/**
 * Inicializador seguro do dataLayer no navegador
 */
export function getOrCreateDataLayer(): Array<Record<string, unknown>> {
  if (typeof window === 'undefined') {
    return [];
  }
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

/**
 * Envia um payload seguro ao dataLayer
 */
export function pushToDataLayer(eventPayload: Record<string, unknown>): void {
  try {
    const dataLayer = getOrCreateDataLayer();
    dataLayer.push(eventPayload);
  } catch (error) {
    console.warn('[GTM dataLayer error]:', error);
  }
}

/**
 * Verifica se uma URL aponta para canais WhatsApp
 */
export function isWhatsAppHref(href?: string | null): boolean {
  if (!href) return false;
  const normalized = href.trim().toLowerCase();
  return (
    normalized.includes('wa.me/') ||
    normalized.includes('wa.me?') ||
    normalized.includes('api.whatsapp.com') ||
    normalized.includes('whatsapp.com/send') ||
    normalized.startsWith('whatsapp:')
  );
}

const CLICK_DEBOUNCE_MS = 350;
let lastFallbackClickTime = 0;
let lastLeadTime = 0;

/**
 * Evento: whatsapp_click
 * Registra cliques em botões e links diretos que direcionam ao WhatsApp em qualquer página,
 * com deduplicação por evento nativo (compartilhada com o listener global pré-hidratação)
 * e proteção contra duplo clique acidental no mesmo elemento.
 */
export function trackWhatsAppClick(
  buttonLocation: WhatsAppButtonLocation,
  sourceEvent?: Event,
  sourceElement?: Element | null
): void {
  const state = getWaTrackingState();
  const now = Date.now();

  if (state && sourceEvent) {
    if (state.trackedEvents.has(sourceEvent)) {
      return;
    }
    state.trackedEvents.add(sourceEvent);
  }

  if (state && sourceElement) {
    const lastElementTime = state.lastByElement.get(sourceElement) ?? 0;
    if (now - lastElementTime < CLICK_DEBOUNCE_MS) {
      return;
    }
    state.lastByElement.set(sourceElement, now);
  } else if (!sourceElement) {
    if (now - lastFallbackClickTime < CLICK_DEBOUNCE_MS) {
      return;
    }
    lastFallbackClickTime = now;
  }

  pushToDataLayer({
    event: 'whatsapp_click',
    button_location: buttonLocation,
  });
}

/**
 * Evento: generate_lead
 * Registra envio com validação completa do formulário de orçamento/contato.
 * Disparado antes do redirecionamento para o WhatsApp, estritamente sem dados pessoais.
 */
export function trackGenerateLead(): void {
  const now = Date.now();
  // Evita reenvio duplicado do evento em intervalo curto
  if (now - lastLeadTime < 1000) {
    return;
  }
  lastLeadTime = now;

  pushToDataLayer({
    event: 'generate_lead',
  });
}
