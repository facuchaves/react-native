import React, { useMemo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../theme';
import { makeFormStyles } from '../entities/form/formStyles';

const ProfileScreen = () => {
  const { t } = useTranslation();
  const { colors, isDark, toggleTheme } = useTheme();
  const styles = useMemo(() => makeFormStyles(colors), [colors]);

  return (
    <View style={[styles.screen, styles.content]}>
      <Text style={styles.title}>{t('profile.title')}</Text>
      <TouchableOpacity
        testID="toggle_theme_id"
        style={styles.button}
        onPress={toggleTheme}>
        <Text style={styles.buttonText}>
          {t('profile.theme')} ({isDark ? 'dark' : 'light'})
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileScreen;
