import { StyleSheet } from 'react-native';
import { ThemeColors, spacing, radius, typography } from '../../theme';

export const makeStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    container: {
      paddingVertical: spacing.sm,
      paddingBottom: spacing.xl,
    },
    toolbar: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      gap: spacing.sm,
    },
    searchRow: {
      flexDirection: 'row',
      gap: spacing.sm,
      alignItems: 'center',
    },
    searchInput: {
      flex: 1,
      backgroundColor: colors.card,
      color: colors.text.primary,
      borderRadius: radius.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
    },
    chips: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
    },
    chip: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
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
    addButton: {
      backgroundColor: colors.primary,
      borderRadius: radius.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
    },
    addButtonText: {
      color: colors.text.white,
      fontWeight: typography.weightBold,
    },
    listItem: {
      marginHorizontal: spacing.lg,
      marginVertical: spacing.sm,
      padding: spacing.md,
      backgroundColor: colors.card,
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: radius.md,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 6,
      elevation: 3,
    },
    thumbnail: {
      width: 48,
      height: 48,
      borderRadius: radius.sm,
      backgroundColor: colors.subtle,
    },
    listItemName: {
      fontWeight: typography.weightBold,
      fontSize: typography.sizeLg,
      color: colors.text.primary,
    },
    listItemMeta: {
      color: colors.text.secondary,
      fontSize: typography.sizeMd,
      marginTop: 2,
    },
    listItemInfo: {
      flex: 1,
      marginLeft: spacing.md,
    },
    scoreBadge: {
      backgroundColor: colors.subtle,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radius.sm,
    },
    scoreBadgeText: {
      fontSize: typography.sizeSm,
      fontWeight: typography.weightBold,
      color: colors.primary,
    },
    rowBack: {
      alignItems: 'center',
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'flex-end',
      marginHorizontal: spacing.lg,
      marginVertical: spacing.sm,
      borderRadius: radius.md,
      overflow: 'hidden',
    },
    btnEdit: {
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      width: 75,
      height: '100%',
    },
    btnPatch: {
      backgroundColor: colors.subtle,
      justifyContent: 'center',
      alignItems: 'center',
      width: 75,
      height: '100%',
    },
    btnDelete: {
      backgroundColor: colors.danger,
      justifyContent: 'center',
      alignItems: 'center',
      width: 75,
      height: '100%',
    },
    btnText: {
      color: colors.text.white,
      fontWeight: typography.weightBold,
      fontSize: typography.sizeSm,
    },
    btnPatchText: {
      color: colors.text.primary,
      fontWeight: typography.weightBold,
      fontSize: typography.sizeSm,
    },
    empty: {
      textAlign: 'center',
      color: colors.text.secondary,
      marginTop: spacing.xl,
    },
    pagination: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
    },
    paginationText: {
      color: colors.text.secondary,
    },
    loading: {
      marginTop: spacing.xl,
    },
  });
