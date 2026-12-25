/**
 * Configuración central del sitio.
 * Todo lo que tengas que personalizar (nombre, links, formulario, tarifas) está acá.
 */
export const SITE = {
  name: "The Route Gallery",
  /** Tu nombre tal como querés que aparezca en "About" y en la firma de los artículos. */
  founderName: 'Macarena García Bongiovanni',
  /** Email de contacto público. */
  email: 'macarena.garciabongiovanni@fora.travel',
  /** Email al que llegan las consultas del formulario "Work With Me". */
  inquiryEmail: 'macarenagbongiovanni@gmail.com',
  /** Link completo al Instagram de la marca (ej. https://instagram.com/thecuratorsatlas). Vacío = no se muestra. */
  instagram: '',
  /** Formulario seguro de solicitud de viaje en Fora. */
  foraProfileUrl: 'https://secure.foratravel.com/intake/3I8SWXwspi',
  /**
   * Endpoint del formulario "Work With Me".
   * Opción simple y gratuita: crear un formulario en https://formspree.io y pegar acá su URL
   * (ej. https://formspree.io/f/abcdwxyz). Si queda vacío, el formulario abre un email prellenado.
   */
  formEndpoint: 'https://formspree.io/f/xqpbwpep',
};

/**
 * Tarifas de los formatos de consultoría (outbound / regional).
 * Dejá `null` para mostrar "Tarifa a consultar".
 */
export const PRICES: Record<'express' | 'essential' | 'grand', string | null> = {
  express: null, // ej. 'USD 60'
  essential: null, // ej. 'USD 180'
  grand: null, // ej. 'Desde USD 350'
};
