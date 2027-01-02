import { StyleSheet } from 'react-native';
import { ThemeColors, radius, spacing, typography } from '../../theme';

export const makeFormStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: spacing.lg,
      paddingBottom: spacing.xl,
    },
    title: {
      fontSize: typography.sizeXl,
      fontWeight: typography.weightBold,
      color: colors.text.primary,
      marginBottom: spacing.lg,
    },
    label: {
      color: colors.text.secondary,
      marginBottom: spacing.xs,
      fontSize: typography.sizeSm,
    },
    input: {
      backgroundColor: colors.card,
      color: colors.text.primary,
      borderRadius: radius.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      marginBottom: spacing.md,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: spacing.md,
    },
    chips: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
      marginBottom: spacing.md,
    },
    chip: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radius.round,
      backgroundColor: colors.subtle,
    },
    chipActive: {
      backgroundColor: colors.primary,
    },
    chipText: {
      color: colors.text.primary,
      fontSize: typography.sizeSm,
    },
    chipTextActive: {
      color: colors.text.white,
      fontWeight: typography.weightBold,
    },
    fieldError: {
      color: colors.danger,
      marginTop: -spacing.sm,
      marginBottom: spacing.md,
    },
    actions: {
      flexDirection: 'row',
      gap: spacing.md,
      marginTop: spacing.md,
    },
    button: {
      flex: 1,
      backgroundColor: colors.primary,
      borderRadius: radius.md,
      paddingVertical: spacing.md,
      alignItems: 'center',
    },
    buttonDisabled: {
      opacity: 0.5,
    },
    buttonSecondary: {
      backgroundColor: colors.subtle,
    },
    buttonDanger: {
      backgroundColor: colors.danger,
    },
    deleteButton: {
      marginTop: spacing.md,
    },
    buttonText: {
      color: colors.text.white,
      fontWeight: typography.weightBold,
    },
    buttonTextSecondary: {
      color: colors.text.primary,
    },
  });
