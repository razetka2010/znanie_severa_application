import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { COMPANY_INFO, PROJECTS, SERVICES } from '@/constants/content';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <ThemedView style={styles.hero}>
        <Image
          source={require('@/assets/images/znanie severa.png')}
          style={styles.heroImage}
        />
        <ThemedText type="title" style={styles.heroTitle}>
          {COMPANY_INFO.name}
        </ThemedText>
        <ThemedText type="subtitle" style={styles.heroSubtitle}>
          {COMPANY_INFO.tagline}
        </ThemedText>
      </ThemedView>

      {/* Stats */}
      <View style={styles.stats}>
        <View style={styles.statItem}>
          <ThemedText type="defaultSemiBold" style={[styles.statNumber, { color: theme.tint }]}>
            {COMPANY_INFO.stats.projects}
          </ThemedText>
          <ThemedText style={styles.statLabel}>Проектов</ThemedText>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <ThemedText type="defaultSemiBold" style={[styles.statNumber, { color: theme.tint }]}>
            24/7
          </ThemedText>
          <ThemedText style={styles.statLabel}>Поддержка</ThemedText>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <ThemedText type="defaultSemiBold" style={[styles.statNumber, { color: theme.tint }]}>
            100%
          </ThemedText>
          <ThemedText style={styles.statLabel}>Подход</ThemedText>
        </View>
      </View>

      {/* Featured Services */}
      <View style={styles.section}>
        <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
          Наши услуги
        </ThemedText>

        <View style={styles.servicesList}>
          {SERVICES.map((service) => (
            <ThemedView key={service.id} style={styles.serviceItem}>
              <ThemedText style={styles.serviceIcon}>{service.icon}</ThemedText>
              <ThemedText style={styles.serviceTitle}>{service.title}</ThemedText>
              <ThemedText style={styles.serviceDesc}>{service.description}</ThemedText>
            </ThemedView>
          ))}
        </View>
      </View>

      {/* Featured Projects */}
      <View style={styles.section}>
        <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
          Избранные проекты
        </ThemedText>

        <View style={styles.projectsList}>
          {PROJECTS.slice(0, 2).map((project) => (
            <ThemedView key={project.id} style={styles.projectPreview}>
              <ThemedText style={styles.projectIcon}>{project.icon}</ThemedText>
              <View style={styles.projectContent}>
                <ThemedText type="defaultSemiBold" style={styles.projectTitle}>
                  {project.title}
                </ThemedText>
                <ThemedText style={styles.projectPreviewDesc}>
                  {project.description.substring(0, 60)}...
                </ThemedText>
              </View>
            </ThemedView>
          ))}
        </View>
      </View>

      {/* About Section */}
      <ThemedView style={styles.aboutSection}>
        <ThemedText type="defaultSemiBold" style={styles.aboutTitle}>
          О компании
        </ThemedText>
        <ThemedText style={styles.aboutText}>{COMPANY_INFO.description}</ThemedText>
      </ThemedView>

      {/* CTA */}
      <View style={styles.ctaSection}>
        <ThemedText style={styles.ctaText}>
          Хотите узнать больше? Посетите все разделы приложения!
        </ThemedText>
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
  hero: {
    paddingVertical: 32,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 24,
    marginTop: 20,
    alignItems: 'center',
    gap: 16,
  },
  heroTitle: {
    fontSize: 32,
    textAlign: 'center',
  },
  heroSubtitle: {
    marginTop: 8,
    textAlign: 'center',
    opacity: 0.7,
  },
  heroImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    opacity: 0.2,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  servicesList: {
    gap: 12,
  },
  serviceItem: {
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },
  serviceIcon: {
    fontSize: 24,
  },
  serviceTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  serviceDesc: {
    fontSize: 12,
    opacity: 0.7,
    lineHeight: 18,
  },
  projectsList: {
    gap: 12,
  },
  projectPreview: {
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  projectIcon: {
    fontSize: 28,
  },
  projectContent: {
    flex: 1,
    gap: 4,
  },
  projectTitle: {
    fontSize: 14,
  },
  projectPreviewDesc: {
    fontSize: 12,
    opacity: 0.7,
  },
  aboutSection: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 32,
    gap: 8,
  },
  aboutTitle: {
    fontSize: 16,
  },
  aboutText: {
    fontSize: 13,
    lineHeight: 20,
    opacity: 0.8,
  },
  ctaSection: {
    paddingVertical: 20,
    paddingHorizontal: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    marginBottom: 16,
  },
  ctaText: {
    fontSize: 13,
    opacity: 0.7,
    textAlign: 'center',
  },
  footer: {
    height: 20,
  },
});
