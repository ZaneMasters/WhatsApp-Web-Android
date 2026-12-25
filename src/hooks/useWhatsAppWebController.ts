import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler } from 'react-native';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import { MobileChatFit, MobilePane, ViewMode } from '../constants/config';
import { buildLayoutInjectionScript } from '../utils/injectedScripts';

export type TypedWebView = WebView<Record<string, unknown>>;

export function useWhatsAppWebController() {
  const webViewRef = useRef<TypedWebView>(null);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [viewMode, setViewMode] = useState<ViewMode>('responsive');
  const [activePane, setActivePane] = useState<MobilePane>('chats');
  const [mobileChatFit, setMobileChatFit] = useState<MobileChatFit>('fit');

  const syncLayoutWithWebView = useCallback(
    (mode: ViewMode, pane: MobilePane, fit: MobileChatFit) => {
      const script = buildLayoutInjectionScript(mode, pane, fit);
      webViewRef.current?.injectJavaScript(script);
    },
    []
  );

  useEffect(() => {
    syncLayoutWithWebView(viewMode, activePane, mobileChatFit);
  }, [viewMode, activePane, mobileChatFit, syncLayoutWithWebView]);

  // Manejo del botón físico "Atrás" en Android:
  // Si el usuario está viendo una conversación en modo móvil, vuelve a la lista de chats.
  useEffect(() => {
    const onBackPress = () => {
      if (viewMode === 'responsive' && activePane === 'conversation') {
        setActivePane('chats');
        return true;
      }
      return false;
    };

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress
    );
    return () => subscription.remove();
  }, [viewMode, activePane]);

  const handleLoadStart = useCallback(() => {
    setHasError(false);
  }, []);

  const handleLoadEnd = useCallback(() => {
    setIsLoading(false);
    syncLayoutWithWebView(viewMode, activePane, mobileChatFit);
  }, [syncLayoutWithWebView, viewMode, activePane, mobileChatFit]);

  const handleError = useCallback((description?: string) => {
    setIsLoading(false);
    setHasError(true);
    setErrorMessage(
      description || 'No se pudo conectar con WhatsApp Web. Verifica tu conexión a internet.'
    );
  }, []);

  const handleWebViewMessage = useCallback((event: WebViewMessageEvent) => {
    try {
      const payload = JSON.parse(event.nativeEvent.data);
      if (payload?.type === 'CHAT_SELECTED') {
        setActivePane('conversation');
      }
    } catch {
      // Ignorar mensajes que no sean JSON de nuestro script
    }
  }, []);

  const reload = useCallback(() => {
    setHasError(false);
    setIsLoading(true);
    webViewRef.current?.reload();
  }, []);

  const toggleViewMode = useCallback(() => {
    setViewMode((prev) => (prev === 'responsive' ? 'desktop' : 'responsive'));
  }, []);

  const toggleMobileChatFit = useCallback(() => {
    setMobileChatFit((prev) => (prev === 'fit' ? 'scroll' : 'fit'));
  }, []);

  return {
    webViewRef,
    isLoading,
    hasError,
    errorMessage,
    viewMode,
    activePane,
    mobileChatFit,
    setActivePane,
    toggleViewMode,
    toggleMobileChatFit,
    reload,
    handleLoadStart,
    handleLoadEnd,
    handleError,
    handleWebViewMessage,
  };
}
