import { StyleSheet } from 'react-native';
import { ThemeColors, spacing, radius, typography } from '../../theme';

export const makeStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingVertical: spacing.sm,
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
    listItemName: {
      fontWeight: typography.weightBold,
      fontSize: typography.sizeLg,
      color: colors.text.primary,
    },
    listItemScore: {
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
  });
