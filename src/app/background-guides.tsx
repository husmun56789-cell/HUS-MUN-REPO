import Head from 'expo-router/head';
import { StyleSheet, Text } from 'react-native';

import { LinkCards } from '../components/Callouts';
import { NavBar } from '../components/NavBar';
import { SectionHeading } from '../components/Ornament';
import { PageScroll } from '../components/PageScroll';
import { Reveal } from '../components/Reveal';
import { Footer, Section } from '../components/Sections';
import { links } from '../data/committees';
import { colors, fonts, space } from '../theme';

export default function BackgroundGuidesPage() {
  return (
    <PageScroll>
      <Head>
        <title>Background Guides — HUSMUN 2026</title>
      </Head>
      <NavBar />
      <Section style={styles.section}>
        <Reveal style={styles.heading}>
          <SectionHeading eyebrow="Preparation" title="Background Guides" />
          <Text style={styles.intro}>Read your committee’s guide before the conference.</Text>
        </Reveal>
        <Reveal delay={120}>
          <LinkCards cards={links.backgroundGuides} cta="Open Guides" />
        </Reveal>
      </Section>
      <Footer />
    </PageScroll>
  );
}

const styles = StyleSheet.create({
  section: { flexGrow: 1 },
  heading: { gap: space.md },
  intro: { fontFamily: fonts.serifItalic, fontSize: 20, color: colors.muted, textAlign: 'center' },
});
