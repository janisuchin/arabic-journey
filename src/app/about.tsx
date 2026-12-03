import { APP_NAME, VERSION } from '@/base/config';
import { openPrivacyPolicy } from '@/base/privacy';
import { TapText } from '@/components/tap';
import { AppText, Button, Card, Screen } from '@/components/ui';
import { course, culture, days, grammar, roleplays, scenarios, vocabulary } from '@/content';

export default function About() {
  return (
    <Screen title="About" testID="about">
      <AppText size={22} weight="800">
        {APP_NAME} {VERSION}
      </AppText>
      <TapText
        text="رِحْلَة الْعَرَبِيَّة"
        segs={[
          ['رِحْلَة', 'journey'],
          ['الْعَرَبِيَّة', 'Arabic (the language)'],
        ]}
        size={26}
      />
      <AppText>
        A structured, local-first course in Modern Standard Arabic for English speakers. Arabic always reads right to left, every
        Arabic word can be tapped, heard and understood, and your progress never leaves your device.
      </AppText>
      <Card>
        <AppText weight="800">What is in this version</AppText>
        <AppText size={14} testID="about-counts">
          {days.length} days in {course?.weeks.length ?? 13} weeks, each week with a test, and a final exam. {vocabulary.length}{' '}
          course words, the whole alphabet, {grammar.length} grammar guides, {scenarios.length} real-life scenarios
          {roleplays.length === scenarios.length
            ? ', each with a branching role-play'
            : ` (${roleplays.length} with a role-play)`}
          , {culture.length} culture chapters and a 5,000-word dictionary.
        </AppText>
      </Card>
      <Card>
        <AppText weight="800">Privacy</AppText>
        <AppText size={14}>No account, no ads, no analytics. Your progress stays on this device; nothing is sent to us.</AppText>
        <Button
          kind="secondary"
          label="Privacy policy"
          icon="document-text-outline"
          onPress={openPrivacyPolicy}
          testID="about-privacy"
        />
      </Card>
      <Card>
        <AppText weight="800">Known limitations</AppText>
        {[
          'No certificates and no guaranteed level. Levels are an approximate guide.',
          'Audio is your device’s text-to-speech: a computer-generated voice, not a native-speaker recording.',
          'All lesson content is marked “needs review”. It was written and checked automatically and by AI, not yet by a native-speaker teacher.',
          'Stroke-order animations are not included yet.',
          'The 5,000-word dictionary comes from English Wiktionary (open data) and was checked by AI review, not by a teacher. Course words show their course card.',
          'Speaking lab: speech recognition (web browsers that have it, after you allow it) only shows which words it wrote down; it is not a pronunciation score. The Android and iOS builds have no recogniser: use record-and-compare.',
          'Transliteration follows ALA-LC conventions in pausal form; dialect pronunciation differs from Modern Standard Arabic.',
        ].map((t) => (
          <AppText key={t} size={14}>
            • {t}
          </AppText>
        ))}
      </Card>
    </Screen>
  );
}
