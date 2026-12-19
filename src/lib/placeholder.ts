/** Köşeli parantezli yer tutucu metin mi? ("[KURUM ADI]", "[TARİH]" gibi). Bunlar sitede gösterilmez. */
export const isPlaceholder = (v: unknown) => typeof v === 'string' && /\[[^\]]+\]/.test(v);
export const real = (v: unknown) => !isPlaceholder(v);
