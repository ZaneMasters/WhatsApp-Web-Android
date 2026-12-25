import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { WebViewErrorEvent } from 'react-native-webview/lib/WebViewTypes';
import { ErrorFallback, LoadingOverlay } from '../components/StatusViews';
import { TopToolbar } from '../components/TopToolbar';
import { COLORS, WHATSAPP_CONFIG } from '../constants/config';
import { useWhatsAppWebController } from '../hooks/useWhatsAppWebController';
import {
  BEFORE_CONTENT_LOADED_SCRIPT,
  buildLayoutInjectionScript,
} from '../utils/injectedScripts';

export const WhatsAppWebScreen: React.FC = () => {
  const {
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
  } = useWhatsAppWebController();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <TopToolbar
        viewMode={viewMode}
        activePane={activePane}
        mobileChatFit={mobileChatFit}
        onSelectPane={setActivePane}
        onToggleViewMode={toggleViewMode}
        onToggleMobileChatFit={toggleMobileChatFit}
        onReload={reload}
      />

      <View style={styles.webViewContainer}>
        {hasError ? (
          <ErrorFallback message={errorMessage} onRetry={reload} />
        ) : (
          <WebView<Record<string, unknown>>
            ref={webViewRef}
            source={{ uri: WHATSAPP_CONFIG.URL }}
            originWhitelist={[...WHATSAPP_CONFIG.ALLOWED_ORIGINS]}
            userAgent={WHATSAPP_CONFIG.DESKTOP_USER_AGENT}
            // Persistencia de sesión para no escanear el QR cada vez
            domStorageEnabled={true}
            javaScriptEnabled={true}
            sharedCookiesEnabled={true}
            thirdPartyCookiesEnabled={true}
            cacheEnabled={true}
            cacheMode="LOAD_DEFAULT"
            // Multimedia y permisos para audios/notas de voz/archivos
            allowsInlineMediaPlayback={true}
            mediaPlaybackRequiresUserAction={false}
            allowFileAccess={true}
            setSupportMultipleWindows={false}
            // Escalado, zoom y scroll horizontal fluido
            scalesPageToFit={true}
            setBuiltInZoomControls={true}
            setDisplayZoomControls={false}
            nestedScrollEnabled={true}
            showsHorizontalScrollIndicator={true}
            bounces={false}
            // Scripts de simulación de escritorio y diseño adaptativo
            injectedJavaScriptBeforeContentLoaded={BEFORE_CONTENT_LOADED_SCRIPT}
            injectedJavaScript={buildLayoutInjectionScript(
              viewMode,
              activePane,
              mobileChatFit
            )}
            onLoadStart={handleLoadStart}
            onLoadEnd={handleLoadEnd}
            onError={(syntheticEvent: WebViewErrorEvent) =>
              handleError(syntheticEvent.nativeEvent.description)
            }
            onMessage={handleWebViewMessage}
            style={styles.webView}
          />
        )}

        {isLoading && !hasError && <LoadingOverlay />}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  webViewContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  webView: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});
