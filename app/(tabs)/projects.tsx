import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { PROJECTS } from '@/constants/content';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Linking, ScrollView, StyleSheet, View } from 'react-native';

export default function ProjectsScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const openLink = (url: string) => {
    Linking.openURL(url).catch(() => {
      // Handle error silently
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <ThemedText type="title">Наши проекты</ThemedText>
        <ThemedText type="subtitle" style={styles.headerSub}>
          Реальные кейсы, которые мы реализовали
        </ThemedText>
      </View>

      <View style={styles.projectsContainer}>
        {PROJECTS.map((project) => (
          <ThemedView key={project.id} style={styles.projectCard}>
            <View style={styles.projectHeader}>
              <ThemedText style={styles.icon}>{project.icon}</ThemedText>
              <View style={styles.projectTitleContainer}>
                <ThemedText type="defaultSemiBold" style={styles.title}>
                  {project.title}
                </ThemedText>
              </View>
            </View>

            <ThemedText style={styles.description}>{project.description}</ThemedText>

            <View style={styles.techStack}>
              {project.tech.map((tech, idx) => (
                <View key={idx} style={[styles.techBadge, { backgroundColor: theme.tint + '20' }]}>
                  <ThemedText style={[styles.techText, { color: theme.tint }]}>
                    {tech}
                  </ThemedText>
                </View>
              ))}
            </View>

            <ThemedText
              style={[styles.link, { color: theme.tint }]}
              onPress={() => openLink(project.link)}>
              Посмотреть проект →
            </ThemedText>
          </ThemedView>
        ))}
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
  projectsContainer: {
    gap: 16,
    marginBottom: 32,
  },
  projectCard: {
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  projectHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  icon: {
    fontSize: 36,
  },
  projectTitleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
  },
  techStack: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  techBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  techText: {
    fontSize: 12,
    fontWeight: '600',
  },
  link: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 4,
  },
});
