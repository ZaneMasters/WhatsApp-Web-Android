import {
  MobileChatFit,
  MobilePane,
  ViewMode,
  WHATSAPP_CONFIG,
} from '../constants/config';

/**
 * Script ejecutado ANTES de que cargue el DOM de WhatsApp Web.
 * Sobrescribe las propiedades de navigator para simular un navegador de escritorio
 * y evitar cualquier redirección a la landing móvil.
 */
export const BEFORE_CONTENT_LOADED_SCRIPT = `
(function() {
  try {
    Object.defineProperty(navigator, 'userAgent', {
      get: function() { return '${WHATSAPP_CONFIG.DESKTOP_USER_AGENT}'; },
      configurable: true
    });
    Object.defineProperty(navigator, 'platform', {
      get: function() { return '${WHATSAPP_CONFIG.PLATFORM}'; },
      configurable: true
    });
    Object.defineProperty(navigator, 'vendor', {
      get: function() { return '${WHATSAPP_CONFIG.VENDOR}'; },
      configurable: true
    });
    Object.defineProperty(navigator, 'maxTouchPoints', {
      get: function() { return 0; },
      configurable: true
    });
  } catch (e) {}
})();
true;
`;

const RESPONSIVE_STYLES = `
/* ===== MODO MOVIL: DESBLOQUEO DE CONTENEDORES PADRE ===== */
html[data-wa-mode="responsive"],
html[data-wa-mode="responsive"] body,
html[data-wa-mode="responsive"] #app,
html[data-wa-mode="responsive"] .app-wrapper-web,
html[data-wa-mode="responsive"] [data-wa-ancestor="true"] {
  min-width: 0 !important;
  width: 100% !important;
  max-width: 100vw !important;
  margin: 0 !important;
  padding: 0 !important;
  top: 0 !important;
  height: 100% !important;
  max-height: 100% !important;
  box-sizing: border-box !important;
}

/* Pantalla de QR / Login (antes de que exista #side) */
html[data-wa-mode="responsive"]:not([data-wa-ready="true"]),
html[data-wa-mode="responsive"]:not([data-wa-ready="true"]) body {
  overflow-x: auto !important;
  overflow-y: auto !important;
  -webkit-overflow-scrolling: touch !important;
}

html[data-wa-mode="responsive"]:not([data-wa-ready="true"]) .landing-wrapper,
html[data-wa-mode="responsive"]:not([data-wa-ready="true"]) .landing-window,
html[data-wa-mode="responsive"]:not([data-wa-ready="true"]) .landing-main {
  min-width: 0 !important;
  width: 100% !important;
  max-width: 100vw !important;
  padding: 12px !important;
  box-sizing: border-box !important;
}

/* App cargada con sesión activa */
html[data-wa-mode="responsive"][data-wa-ready="true"],
html[data-wa-mode="responsive"][data-wa-ready="true"] body {
  overflow: hidden !important;
}

html[data-wa-mode="responsive"][data-wa-ready="true"] [data-wa-role="split-root"] {
  display: flex !important;
  flex-direction: row !important;
  flex: 1 1 0% !important;
  min-width: 0 !important;
  width: 100% !important;
  max-width: 100vw !important;
  height: 100% !important;
  overflow: hidden !important;
}

/* ===== PANEL: LISTA DE CHATS ===== */
html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="chats"] [data-wa-role="nav-rail"] {
  display: flex !important;
  flex: 0 0 56px !important;
  width: 56px !important;
  min-width: 56px !important;
  max-width: 56px !important;
  overflow: hidden !important;
}

html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="chats"] [data-wa-role="pane-side"] {
  display: flex !important;
  flex-direction: column !important;
  flex: 1 1 0% !important;
  min-width: 0 !important;
  width: auto !important;
  max-width: 100% !important;
  height: 100% !important;
}

html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="chats"] [data-wa-side-inner="true"],
html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="chats"] #side {
  min-width: 0 !important;
  width: 100% !important;
  max-width: 100% !important;
  height: 100% !important;
  flex: 1 1 auto !important;
}

html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="chats"] [data-wa-role="pane-main"],
html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="chats"] [data-wa-role="split-root"] > div:not([data-wa-role="pane-side"]):not([data-wa-role="nav-rail"]):not([data-wa-role="pane-drawer"]) {
  display: none !important;
}

/* ===== PANEL: CONVERSACIÓN ACTIVA ===== */
html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="conversation"] [data-wa-role="nav-rail"],
html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="conversation"] [data-wa-role="pane-side"],
html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="conversation"] [data-wa-role="split-root"] > div:not([data-wa-role="pane-main"]):not([data-wa-role="pane-drawer"]),
html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="conversation"] [data-wa-role="split-root"] > header {
  display: none !important;
}

html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="conversation"] [data-wa-role="pane-main"] {
  display: flex !important;
  flex-direction: column !important;
  flex: 1 1 100% !important;
  min-width: 0 !important;
  width: 100% !important;
  max-width: 100% !important;
  height: 100% !important;
  overflow-x: auto !important;
  overflow-y: hidden !important;
  -webkit-overflow-scrolling: touch !important;
}

/* Submodo AJUSTADO (100% ancho del celular + scroll horizontal de respaldo si algo desborda) */
html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="conversation"][data-wa-fit="fit"] [data-wa-main-inner="true"],
html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="conversation"][data-wa-fit="fit"] #main {
  min-width: 0 !important;
  width: 100% !important;
  max-width: 100% !important;
  flex: 1 1 100% !important;
  height: 100% !important;
  overflow-x: auto !important;
  -webkit-overflow-scrolling: touch !important;
  box-sizing: border-box !important;
}

/* Submodo SCROLL HORIZONTAL (lienzo cómodo de 560px con deslizamiento horizontal fluido) */
html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="conversation"][data-wa-fit="scroll"] [data-wa-role="split-root"] {
  overflow-x: auto !important;
  -webkit-overflow-scrolling: touch !important;
}

html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="conversation"][data-wa-fit="scroll"] [data-wa-main-inner="true"],
html[data-wa-mode="responsive"][data-wa-ready="true"][data-wa-pane="conversation"][data-wa-fit="scroll"] #main {
  min-width: 560px !important;
  width: 560px !important;
  max-width: none !important;
  flex: 0 0 560px !important;
  height: 100% !important;
  box-sizing: border-box !important;
}

/* ===== AJUSTES INTERNOS DEL CHAT (#main) PARA PANTALLAS MÓVILES ===== */
html[data-wa-mode="responsive"][data-wa-fit="fit"] #main > div {
  min-width: 0 !important;
}

html[data-wa-mode="responsive"][data-wa-fit="fit"] #main header {
  padding-left: 8px !important;
  padding-right: 6px !important;
  min-width: 0 !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}

html[data-wa-mode="responsive"][data-wa-fit="fit"] #main header > div {
  min-width: 0 !important;
}

html[data-wa-mode="responsive"][data-wa-fit="fit"] #main .message-in,
html[data-wa-mode="responsive"][data-wa-fit="fit"] #main .message-out {
  padding-left: 8px !important;
  padding-right: 8px !important;
}

html[data-wa-mode="responsive"][data-wa-fit="scroll"] #main .message-in,
html[data-wa-mode="responsive"][data-wa-fit="scroll"] #main .message-out {
  padding-left: 16px !important;
  padding-right: 16px !important;
}

html[data-wa-mode="responsive"][data-wa-fit="fit"] #main [data-testid="msg-container"] {
  max-width: calc(100vw - 28px) !important;
}

html[data-wa-mode="responsive"][data-wa-fit="fit"] #main footer {
  padding-left: 4px !important;
  padding-right: 4px !important;
  min-width: 0 !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}

html[data-wa-mode="responsive"][data-wa-fit="fit"] #main footer > div {
  padding-left: 4px !important;
  padding-right: 4px !important;
  min-width: 0 !important;
  gap: 4px !important;
}

/* Paneles laterales secundarios (Info del contacto / Buscar en el chat) como overlay limpio */
html[data-wa-mode="responsive"][data-wa-ready="true"] [data-wa-role="pane-drawer"] {
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  max-width: 100vw !important;
  min-width: 0 !important;
  height: 100% !important;
  z-index: 200 !important;
  background-color: #111B21 !important;
}
`;

/**
 * Genera el script idempotente que sincroniza el modo visual (móvil/PC),
 * el panel activo (chats/conversación) y el ajuste del chat (ajustado/scroll horizontal)
 * sin depender de clases ofuscadas de WhatsApp Web.
 */
export function buildLayoutInjectionScript(
  viewMode: ViewMode,
  activePane: MobilePane,
  mobileChatFit: MobileChatFit
): string {
  const escapedCss = JSON.stringify(RESPONSIVE_STYLES);

  return `
(function() {
  try {
    if (!window.__waMobileController) {
      var STYLE_ID = 'wa-mobile-custom-style';
      var CSS_TEXT = ${escapedCss};

      function setAttr(el, name, value) {
        if (!el) return;
        if (value == null) {
          if (el.hasAttribute(name)) el.removeAttribute(name);
        } else if (el.getAttribute(name) !== value) {
          el.setAttribute(name, value);
        }
      }

      function clearTaggedAttrs(root) {
        var attrs = ['data-wa-role', 'data-wa-ancestor', 'data-wa-side-inner', 'data-wa-main-inner'];
        for (var i = 0; i < attrs.length; i++) {
          var nodes = root.querySelectorAll('[' + attrs[i] + ']');
          for (var j = 0; j < nodes.length; j++) {
            // Preservar nav-rail detectado previamente aunque esté oculto (width=0)
            if (attrs[i] === 'data-wa-role' && nodes[j].getAttribute('data-wa-role') === 'nav-rail') {
              continue;
            }
            nodes[j].removeAttribute(attrs[i]);
          }
        }
      }

      function getAncestors(el, stopAt) {
        var list = [];
        var cur = el;
        while (cur && cur !== document.body && cur !== document.documentElement) {
          list.push(cur);
          if (cur === stopAt) break;
          cur = cur.parentElement;
        }
        return list;
      }

      function isLikelyNavRail(el, side, main) {
        if (!el || el.nodeType !== 1) return false;
        if (side && (el === side || el.contains(side))) return false;
        if (main && (el === main || el.contains(main))) return false;
        if (el.getAttribute('data-wa-role') === 'nav-rail') return true;
        var hasHeader = el.tagName === 'HEADER' || !!el.querySelector('header');
        if (!hasHeader) return false;
        var rect = el.getBoundingClientRect();
        if (el.tagName === 'HEADER' && rect.width <= 110) return true;
        return rect.width >= 36 && rect.width <= 110 && rect.height >= 160;
      }

      function isLikelyActiveDrawer(el) {
        if (!el || el.nodeType !== 1) return false;
        var rect = el.getBoundingClientRect();
        if (rect.height < 120) return false;
        return !!el.querySelector('header') && el.textContent.trim().length > 0;
      }

      function ensureStylesheet() {
        var style = document.getElementById(STYLE_ID);
        if (!style) {
          style = document.createElement('style');
          style.id = STYLE_ID;
          style.textContent = CSS_TEXT;
          (document.head || document.documentElement).appendChild(style);
        } else if (style.textContent !== CSS_TEXT) {
          style.textContent = CSS_TEXT;
        }
      }

      function updateViewport(mode) {
        var meta = document.querySelector('meta[name="viewport"]');
        if (!meta) {
          meta = document.createElement('meta');
          meta.name = 'viewport';
          (document.head || document.documentElement).appendChild(meta);
        }
        var targetContent = mode === 'desktop'
          ? 'width=1024, initial-scale=0.45, minimum-scale=0.25, maximum-scale=3.0, user-scalable=yes'
          : 'width=device-width, initial-scale=1.0, minimum-scale=0.5, maximum-scale=3.0, user-scalable=yes';
        if (meta.content !== targetContent) {
          meta.content = targetContent;
        }
      }

      var cachedLayout = {
        lca: null,
        sidePane: null,
        mainPane: null
      };

      function isHorizontalContainer(el) {
        if (!el || !window.getComputedStyle) return false;
        var cs = window.getComputedStyle(el);
        var disp = cs.display || '';
        if (disp.indexOf('flex') !== -1) {
          return cs.flexDirection === 'row' || cs.flexDirection === 'row-reverse';
        }
        if (disp.indexOf('grid') !== -1) {
          return true;
        }
        return false;
      }

      function findSplitWithoutMain(side, app) {
        var anc = getAncestors(side, app);

        // Pasada 1: buscar un hermano estrictamente a la DERECHA de la columna de #side
        // (evita confundir overlays/drawers internos de la columna izquierda con el panel derecho)
        for (var k = 1; k < anc.length; k++) {
          var candidate = anc[k];
          var branch = anc[k - 1];
          var branchRect = branch.getBoundingClientRect();
          if (branchRect.width < 100 || branchRect.height < 120) continue;

          var kids = candidate.children;
          var branchIdx = -1;
          for (var b = 0; b < kids.length; b++) {
            if (kids[b] === branch) {
              branchIdx = b;
              break;
            }
          }
          if (branchIdx === -1) continue;

          for (var c = branchIdx + 1; c < kids.length; c++) {
            var sib = kids[c];
            if (sib.tagName === 'SPAN') continue;
            if (isLikelyNavRail(sib, side, null)) continue;
            var sibRect = sib.getBoundingClientRect();
            var isToTheRight = sibRect.left >= branchRect.right - 24;
            if (isToTheRight && sibRect.width >= 120 && sibRect.height >= 150) {
              return { lca: candidate, sidePane: branch, mainPane: sib };
            }
          }
        }

        // Pasada 2 (respaldo): buscar un contenedor flex-row/grid con un div hermano posterior a la rama de #side
        for (var m = 1; m < anc.length; m++) {
          var cand = anc[m];
          var br = anc[m - 1];
          if (!isHorizontalContainer(cand)) continue;
          var chList = cand.children;
          var brIdx = -1;
          for (var r = 0; r < chList.length; r++) {
            if (chList[r] === br) {
              brIdx = r;
              break;
            }
          }
          if (brIdx === -1) continue;
          for (var s = brIdx + 1; s < chList.length; s++) {
            var sibling = chList[s];
            if (sibling.tagName === 'SPAN') continue;
            if (isLikelyNavRail(sibling, side, null)) continue;
            if (sibling.childElementCount > 0 || sibling.textContent.trim().length > 0) {
              return { lca: cand, sidePane: br, mainPane: sibling };
            }
          }
        }

        return null;
      }

      function syncDomTags() {
        var app = document.getElementById('app');
        if (!app) return;

        var side = document.getElementById('side');
        var main = document.getElementById('main');

        if (!side && !main) {
          cachedLayout.lca = null;
          cachedLayout.sidePane = null;
          cachedLayout.mainPane = null;
          setAttr(document.documentElement, 'data-wa-ready', null);
          return;
        }

        setAttr(document.documentElement, 'data-wa-ready', 'true');

        var lca = null;
        var sidePane = null;
        var mainPane = null;

        if (side && main) {
          var sideAnc = getAncestors(side, app);
          var mainAnc = getAncestors(main, app);
          for (var i = 0; i < sideAnc.length; i++) {
            var mainIdx = mainAnc.indexOf(sideAnc[i]);
            if (mainIdx !== -1) {
              lca = sideAnc[i];
              sidePane = i > 0 ? sideAnc[i - 1] : side;
              mainPane = mainIdx > 0 ? mainAnc[mainIdx - 1] : main;
              break;
            }
          }
        } else if (side) {
          // Reutilizar el split detectado previamente si sigue conectado (evita perder mainPane al ocultarlo)
          var cacheValid =
            cachedLayout.lca &&
            cachedLayout.lca.isConnected &&
            cachedLayout.sidePane &&
            cachedLayout.sidePane.isConnected &&
            cachedLayout.mainPane &&
            cachedLayout.mainPane.isConnected &&
            (cachedLayout.sidePane === side || cachedLayout.sidePane.contains(side)) &&
            cachedLayout.sidePane.parentElement === cachedLayout.lca &&
            cachedLayout.mainPane.parentElement === cachedLayout.lca;

          if (cacheValid) {
            lca = cachedLayout.lca;
            sidePane = cachedLayout.sidePane;
            mainPane = cachedLayout.mainPane;
          } else {
            var found = findSplitWithoutMain(side, app);
            if (found) {
              lca = found.lca;
              sidePane = found.sidePane;
              mainPane = found.mainPane;
            }
          }
        }

        if (!lca) return;

        cachedLayout.lca = lca;
        cachedLayout.sidePane = sidePane;
        cachedLayout.mainPane = mainPane;

        clearTaggedAttrs(app);

        setAttr(lca, 'data-wa-role', 'split-root');
        if (sidePane) setAttr(sidePane, 'data-wa-role', 'pane-side');
        if (mainPane) setAttr(mainPane, 'data-wa-role', 'pane-main');

        // Etiquetar nodos internos entre sidePane/#side y mainPane/#main
        if (side && sidePane) {
          var sCur = side;
          while (sCur && sCur !== sidePane) {
            setAttr(sCur, 'data-wa-side-inner', 'true');
            sCur = sCur.parentElement;
          }
        }
        if (main && mainPane) {
          var mCur = main;
          while (mCur && mCur !== mainPane) {
            setAttr(mCur, 'data-wa-main-inner', 'true');
            mCur = mCur.parentElement;
          }
        }

        // Etiquetar ancestros desde lca hasta #app para quitar min-width de escritorio
        var up = lca;
        while (up && up !== document.body) {
          setAttr(up, 'data-wa-ancestor', 'true');
          // Detectar nav-rail entre los hermanos en cada nivel hasta #app
          var children = up.children;
          for (var j = 0; j < children.length; j++) {
            var ch = children[j];
            if (ch === sidePane || ch === mainPane) continue;
            if (isLikelyNavRail(ch, side, main)) {
              setAttr(ch, 'data-wa-role', 'nav-rail');
            }
          }
          if (up === app) break;
          up = up.parentElement;
        }

        // Detectar drawer derecho activo (Info de contacto / Buscar mensajes) dentro de lca
        var lcaKids = lca.children;
        for (var d = 0; d < lcaKids.length; d++) {
          var child = lcaKids[d];
          if (child === sidePane || child === mainPane) continue;
          if (child.getAttribute('data-wa-role') === 'nav-rail') continue;
          if (isLikelyActiveDrawer(child)) {
            setAttr(child, 'data-wa-role', 'pane-drawer');
          }
        }
      }

      var rafId = null;
      function scheduleSync() {
        if (rafId !== null) return;
        rafId = window.requestAnimationFrame(function() {
          rafId = null;
          syncDomTags();
        });
      }

      // Observar cambios del DOM de WhatsApp Web (carga tardía, cambio de chat, drawers)
      var observer = new MutationObserver(function(mutations) {
        for (var i = 0; i < mutations.length; i++) {
          if (mutations[i].type === 'childList') {
            scheduleSync();
            return;
          }
        }
      });

      function startObserving() {
        var target = document.getElementById('app') || document.body;
        if (target) {
          observer.observe(target, { childList: true, subtree: true });
        }
      }

      startObserving();
      window.addEventListener('resize', scheduleSync);

      // Escuchar clics en la lista de chats para abrir automáticamente la conversación
      document.addEventListener('click', function(event) {
        var target = event.target;
        if (!target || !target.closest) return;
        var sidePanel = target.closest('#side');
        if (!sidePanel) return;
        if (target.closest('button[aria-haspopup], [data-icon="down-context"], [data-icon="chevron"], header')) {
          return;
        }
        var chatRow = target.closest('[role="listitem"], [role="row"], [role="gridcell"], [data-testid="cell-frame-container"]');
        if (chatRow && window.ReactNativeWebView) {
          setTimeout(function() {
            window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'CHAT_SELECTED' }));
          }, 80);
        }
      }, true);

      window.__waMobileController = {
        apply: function(mode, pane, fit) {
          ensureStylesheet();
          updateViewport(mode);
          setAttr(document.documentElement, 'data-wa-mode', mode);
          setAttr(document.documentElement, 'data-wa-pane', pane);
          setAttr(document.documentElement, 'data-wa-fit', fit);
          syncDomTags();
          // Re-sincronizar brevemente por si WhatsApp termina de montar #main tras el cambio
          setTimeout(scheduleSync, 150);
          setTimeout(scheduleSync, 500);
        }
      };
    }

    window.__waMobileController.apply('${viewMode}', '${activePane}', '${mobileChatFit}');
  } catch (err) {}
})();
true;
`;
}
