import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { trackWhatsAppClick, WhatsAppButtonLocation } from '../lib/gtm';

export interface WhatsAppLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  location: WhatsAppButtonLocation;
  href: string;
}

/**
 * Link padronizado para pontos diretos de contato via WhatsApp.
 * Emite metadados semânticos no HTML estático (SSG) para suporte pré-hidratação
 * e garante disparo único de `whatsapp_click` no dataLayer para click e auxclick (middle-click).
 */
export function WhatsAppLink({
  location,
  href,
  target = '_blank',
  rel = 'noopener noreferrer',
  onClick,
  onAuxClick,
  children,
  ...rest
}: WhatsAppLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    trackWhatsAppClick(location, event.nativeEvent, event.currentTarget);
    onClick?.(event);
  };

  const handleAuxClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button === 1) {
      trackWhatsAppClick(location, event.nativeEvent, event.currentTarget);
    }
    onAuxClick?.(event);
  };

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      data-whatsapp-track="true"
      data-whatsapp-location={location}
      onClick={handleClick}
      onAuxClick={handleAuxClick}
      {...rest}
    >
      {children}
    </a>
  );
}
