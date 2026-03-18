import { StyleSheet } from 'react-native';
import { colors, spacing, radius, typography } from '../../theme';

export const componentColors = {
  underlayColor: colors.underlay,
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
    paddingVertical: spacing.sm,
  },
  listItem: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.sm,
    padding: spacing.md,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.md,
    // Sombra iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    // Sombra Android
    elevation: 3,
  },
  listItemName: {
    fontWeight: typography.weightBold,
    fontSize: typography.sizeLg,
    color: '#1A1A2E',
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
    backgroundColor: '#F0F2F5',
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
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
    width: 75,
    height: '100%',
  },
  btnDelete: {
    backgroundColor: '#E74C3C',
    justifyContent: 'center',
    alignItems: 'center',
    width: 75,
    height: '100%',
  },
  btnText: {
    color: '#FFF',
    fontWeight: typography.weightBold,
    fontSize: typography.sizeSm,
  },
});
