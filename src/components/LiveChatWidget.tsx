import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site';

declare global {
  interface Window {
    Tawk_API?: {
      hideWidget?: () => void;
      showWidget?: () => void;
      [key: string]: unknown;
    };
    Tawk_LoadStart?: Date;
  }
}

interface LiveChatWidgetProps {
  visible: boolean;
}

/**
 * Loads the Tawk.to Live Chat widget (same live chat integration pattern used on Foviz).
 * Automatically hides the bubble inside the internal Portfolio Manager (#admin) view
 * or while a Case Study Drawer is open.
 */
export function LiveChatWidget({ visible }: LiveChatWidgetProps) {
  useEffect(() => {
    const url = SITE_CONFIG.tawkToEmbedUrl;
    if (!url) return;

    const scriptId = 'ven2-tawk-to-script';
    if (document.getElementById(scriptId)) return;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    const s1 = document.createElement('script');
    s1.id = scriptId;
    s1.async = true;
    s1.src = url;
    s1.charset = 'UTF-8';
    s1.setAttribute('crossorigin', '*');
    document.body.appendChild(s1);
  }, []);

  useEffect(() => {
    const api = window.Tawk_API;
    if (!api) return;
    try {
      if (visible) {
        api.showWidget?.();
      } else {
        api.hideWidget?.();
      }
    } catch {
      // Widget may still be initializing
    }
  }, [visible]);

  return null;
}
