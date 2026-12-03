/** ID de medición GA4 de la propiedad Dynatech · www.dynatech.com.do. Es público. */
export const GA_MEASUREMENT_ID = "G-9JET3799ZE";

/** Misma clave que Umami y el rechazo anterior. No se muestra un aviso nuevo. */
export const ANALYTICS_CONSENT_KEY = "dynatech.analytics-consent.v1";

export function gaDisableKey(id: string = GA_MEASUREMENT_ID) {
  return `ga-disable-${id}`;
}
