import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { SERVICES } from '@/constants/content';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function ServicesScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <ThemedText type="title">Наши услуги</ThemedText>
        <ThemedText type="subtitle" style={styles.headerSub}>
          Индивидуальные решения под ваши задачи
        </ThemedText>
      </View>

      <View style={styles.servicesContainer}>
        {SERVICES.map((service) => (
          <ThemedView key={service.id} style={[styles.serviceCard, { borderLeftColor: theme.tint }]}>
            <View style={styles.serviceHeader}>
              <ThemedText style={styles.icon}>{service.icon}</ThemedText>
              <ThemedText type="defaultSemiBold" style={styles.title}>
                {service.title}
              </ThemedText>
            </View>

            <ThemedText style={styles.description}>{service.description}</ThemedText>

            <View style={styles.featuresList}>
              {service.features.map((feature, idx) => (
                <ThemedText key={idx} style={styles.feature}>
                  • {feature}
                </ThemedText>
              ))}
            </View>
          </ThemedView>
        ))}
      </View>

      <View style={styles.footer}>
        <ThemedText type="subtitle" style={styles.footerText}>
          Стоимость определяется индивидуально
        </ThemedText>
        <ThemedText style={styles.footerSub}>
          Свяжитесь с нами для обсуждения вашего проекта
        </ThemedText>
      </View>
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
  servicesContainer: {
    gap: 16,
    marginBottom: 32,
  },
  serviceCard: {
    borderLeftWidth: 4,
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  serviceHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  icon: {
    fontSize: 32,
  },
  title: {
    flex: 1,
    fontSize: 16,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
  },
  featuresList: {
    gap: 8,
    marginTop: 8,
  },
  feature: {
    fontSize: 13,
    opacity: 0.7,
  },
  footer: {
    paddingVertical: 24,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 8,
  },
  footerSub: {
    fontSize: 13,
    opacity: 0.7,
    textAlign: 'center',
  },
});
