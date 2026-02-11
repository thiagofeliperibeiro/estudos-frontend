import type { Product } from './types';

// Contrato de evento compartilhado evita import direto entre remotes.
export const CART_ADD_ITEM_EVENT = 'cart:add-item';

export function emitCartAddItem(product: Product) {
  window.dispatchEvent(new CustomEvent<Product>(CART_ADD_ITEM_EVENT, { detail: product }));
}

export function onCartAddItem(handler: (product: Product) => void) {
  // Wrapper utilitario para padronizar subscribe/unsubscribe do evento de dominio.
  const listener: EventListener = (event) => {
    const customEvent = event as CustomEvent<Product>;
    handler(customEvent.detail);
  };

  window.addEventListener(CART_ADD_ITEM_EVENT, listener);

  return () => {
    window.removeEventListener(CART_ADD_ITEM_EVENT, listener);
  };
}
