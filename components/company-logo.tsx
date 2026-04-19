import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';

export const CompanyLogo = ({ size = 'large' }: { size?: 'small' | 'medium' | 'large' }) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const sizes = {
    small: 60,
    medium: 80,
    large: 100,
  };

  const fontSize = {
    small: 40,
    medium: 60,
    large: 80,
  };

  const logoSize = sizes[size];
  const logoFontSize = fontSize[size];

  return (
    <View
      style={[
        styles.logoContainer,
        {
          width: logoSize,
          height: logoSize,
          borderRadius: logoSize / 2,
          backgroundColor: colorScheme === 'dark' ? '#1a2a3a' : '#e8f4ff',
          borderColor: theme.tint,
        },
      ]}>
      {/* Owl emoji as logo */}
      <ThemedText style={{ fontSize: logoFontSize, lineHeight: logoFontSize }}>🦉</ThemedText>
    </View>
  );
};

const styles = StyleSheet.create({
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
});
