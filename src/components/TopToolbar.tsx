import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  COLORS,
  MobileChatFit,
  MobilePane,
  ViewMode,
} from '../constants/config';

interface TopToolbarProps {
  viewMode: ViewMode;
  activePane: MobilePane;
  mobileChatFit: MobileChatFit;
  onSelectPane: (pane: MobilePane) => void;
  onToggleViewMode: () => void;
  onToggleMobileChatFit: () => void;
  onReload: () => void;
}

export const TopToolbar: React.FC<TopToolbarProps> = ({
  viewMode,
  activePane,
  mobileChatFit,
  onSelectPane,
  onToggleViewMode,
  onToggleMobileChatFit,
  onReload,
}) => {
  const isResponsive = viewMode === 'responsive';
  const showFitToggle = isResponsive && activePane === 'conversation';
  const isWideScroll = mobileChatFit === 'scroll';

  return (
    <View style={styles.container}>
      <View style={styles.leftGroup}>
        {isResponsive ? (
          <View style={styles.segmentedControl}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Ver lista de chats"
              onPress={() => onSelectPane('chats')}
              style={[
                styles.segmentButton,
                activePane === 'chats' && styles.segmentButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.segmentText,
                  activePane === 'chats' && styles.segmentTextActive,
                ]}
              >
                Chats
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Ver conversación actual"
              onPress={() => onSelectPane('conversation')}
              style={[
                styles.segmentButton,
                activePane === 'conversation' && styles.segmentButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.segmentText,
                  activePane === 'conversation' && styles.segmentTextActive,
                ]}
              >
                Chat
              </Text>
            </Pressable>
          </View>
        ) : (
          <Text style={styles.brandTitle}>WA Web</Text>
        )}
      </View>

      <View style={styles.actionsGroup}>
        {showFitToggle && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Alternar entre chat ajustado a la pantalla y scroll horizontal"
            onPress={onToggleMobileChatFit}
            style={[
              styles.actionChip,
              isWideScroll && styles.actionChipActive,
            ]}
          >
            <Text style={styles.actionChipText}>
              {isWideScroll ? 'Scroll ↔' : 'Ajustado'}
            </Text>
          </Pressable>
        )}

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Cambiar entre modo móvil y modo escritorio"
          onPress={onToggleViewMode}
          style={styles.actionChip}
        >
          <Text style={styles.actionChipText}>
            {isResponsive ? 'Móvil' : 'Modo PC'}
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Recargar WhatsApp Web"
          onPress={onReload}
          style={styles.iconButton}
        >
          <Text style={styles.reloadIcon}>↻</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 6,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  brandTitle: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: 8,
    padding: 2,
  },
  segmentButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  segmentButtonActive: {
    backgroundColor: COLORS.primaryDark,
  },
  segmentText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  segmentTextActive: {
    color: COLORS.textPrimary,
  },
  actionsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionChip: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  actionChipActive: {
    backgroundColor: COLORS.primaryDark,
    borderColor: COLORS.primary,
  },
  actionChipText: {
    color: COLORS.textPrimary,
    fontSize: 12,
    fontWeight: '600',
  },
  iconButton: {
    backgroundColor: COLORS.background,
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  reloadIcon: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
});
