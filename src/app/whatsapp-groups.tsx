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

export default function WhatsAppGroupsPage() {
  return (
    <PageScroll>
      <Head>
        <title>WhatsApp Groups — HUSMUN 2026</title>
      </Head>
      <NavBar />
      <Section style={styles.section}>
        <Reveal style={styles.heading}>
          <SectionHeading eyebrow="Stay Connected" title="WhatsApp Groups" />
          <Text style={styles.intro}>Join your committee’s group for updates from the Secretariat.</Text>
        </Reveal>
        <Reveal delay={120}>
          <LinkCards cards={links.whatsappGroups} cta="Join on WhatsApp" />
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
