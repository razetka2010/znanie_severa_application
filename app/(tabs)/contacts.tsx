import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { COMPANY_INFO, CONTACTS, FAQ } from '@/constants/content';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Linking, ScrollView, Share, StyleSheet, View } from 'react-native';

export default function ContactsScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const callPhone = () => {
    Linking.openURL(`tel:${CONTACTS.phone.replace(/\s/g, '')}`);
  };

  const openTelegram = () => {
    const url = `https://t.me/${CONTACTS.telegram.replace('@', '')}`;
    Linking.openURL(url).catch(() => {
      Linking.openURL(`https://telegram.me/${CONTACTS.telegram.replace('@', '')}`);
    });
  };

  const shareContact = async () => {
    try {
      await Share.share({
        message: `Знание Севера - Цифровые решения\n\nТелефон: ${CONTACTS.phone}\nTelegram: ${CONTACTS.telegram}\nВремя работы: ${CONTACTS.hours}`,
        title: 'Знание Севера',
      });
    } catch (error) {
      // Handle error silently
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <ThemedText type="title">Контакты</ThemedText>
        <ThemedText type="subtitle" style={styles.headerSub}>
          Готовы обсудить ваш проект
        </ThemedText>
      </View>

      {/* Company Info */}
      <ThemedView style={styles.infoCard}>
        <ThemedText type="defaultSemiBold" style={styles.companyName}>
          {COMPANY_INFO.name}
        </ThemedText>
        <ThemedText style={styles.tagline}>{COMPANY_INFO.tagline}</ThemedText>
        <ThemedText style={[styles.description, { marginTop: 12 }]}>
          {COMPANY_INFO.description}
        </ThemedText>
      </ThemedView>

      {/* Contact Methods */}
      <View style={styles.section}>
        <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
          Способы связи
        </ThemedText>

        <ThemedView
          style={[styles.contactCard, { borderLeftColor: theme.tint }]}
          onTouchEnd={callPhone}>
          <ThemedText style={styles.contactLabel}>Телефон</ThemedText>
          <ThemedText style={[styles.contactValue, { color: theme.tint }]}>
            {CONTACTS.phone}
          </ThemedText>
        </ThemedView>

        <ThemedView
          style={[styles.contactCard, { borderLeftColor: theme.tint }]}
          onTouchEnd={openTelegram}>
          <ThemedText style={styles.contactLabel}>Telegram</ThemedText>
          <ThemedText style={[styles.contactValue, { color: theme.tint }]}>
            {CONTACTS.telegram}
          </ThemedText>
        </ThemedView>

        <ThemedView style={[styles.contactCard, { borderLeftColor: theme.tint }]}>
          <ThemedText style={styles.contactLabel}>Время работы</ThemedText>
          <ThemedText style={styles.contactValue}>{CONTACTS.hours}</ThemedText>
          <ThemedText style={styles.contactSub}>Московское время</ThemedText>
        </ThemedView>
      </View>

      {/* Quick FAQ */}
      <View style={styles.section}>
        <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
          Часто задаваемые вопросы
        </ThemedText>

        {FAQ.slice(0, 3).map((faq) => (
          <ThemedView key={faq.id} style={styles.faqCard}>
            <ThemedText type="defaultSemiBold" style={styles.faqQuestion}>
              {faq.question}
            </ThemedText>
            <ThemedText style={styles.faqAnswer}>{faq.answer}</ThemedText>
          </ThemedView>
        ))}

        <ThemedText style={styles.faqNote}>
          Найдите все ответы на вопросы на экране "О компании"
        </ThemedText>
      </View>

      {/* Share Button */}
      <View style={styles.shareSection}>
        <ThemedText
          type="defaultSemiBold"
          style={[styles.shareButton, { color: theme.tint }]}
          onPress={shareContact}>
          Поделиться контактами
        </ThemedText>
      </View>

      {/* Stats */}
      <View style={styles.stats}>
        <View style={styles.statItem}>
          <ThemedText type="defaultSemiBold" style={styles.statNumber}>
            {COMPANY_INFO.stats.projects}
          </ThemedText>
          <ThemedText style={styles.statLabel}>Активных проектов</ThemedText>
        </View>
        <View style={styles.statItem}>
          <ThemedText type="defaultSemiBold" style={styles.statNumber}>
            {COMPANY_INFO.stats.support}
          </ThemedText>
          <ThemedText style={styles.statLabel}>Техподдержка</ThemedText>
        </View>
        <View style={styles.statItem}>
          <ThemedText type="defaultSemiBold" style={styles.statNumber}>
            100%
          </ThemedText>
          <ThemedText style={styles.statLabel}>Индивидуальный подход</ThemedText>
        </View>
      </View>

      <View style={styles.footer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  header: {
    marginBottom: 24,
    paddingTop: 40,
  },
  headerSub: {
    marginTop: 8,
    opacity: 0.7,
  },
  infoCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  companyName: {
    fontSize: 18,
  },
  tagline: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 4,
  },
  description: {
    fontSize: 13,
    lineHeight: 20,
    opacity: 0.8,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    marginBottom: 12,
  },
  contactCard: {
    borderLeftWidth: 4,
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  contactLabel: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 4,
  },
  contactValue: {
    fontSize: 15,
    fontWeight: '600',
  },
  contactSub: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 4,
  },
  faqCard: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  faqQuestion: {
    fontSize: 13,
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 12,
    lineHeight: 18,
    opacity: 0.7,
  },
  faqNote: {
    fontSize: 12,
    opacity: 0.6,
    textAlign: 'center',
    paddingVertical: 12,
  },
  shareSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  shareButton: {
    fontSize: 14,
    fontWeight: '600',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 24,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
    textAlign: 'center',
  },
  footer: {
    height: 20,
  },
});
