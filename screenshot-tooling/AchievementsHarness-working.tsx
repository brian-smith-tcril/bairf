// Throwaway: renders CertificateCard in two rows of three, one with a two-line title in it and one without.
import { CardGrid } from '@openedx/paragon';

import { CertificateCard } from '../CertificateCard';
import type { CertificateCardProps } from '../CertificateCard';

import '@src/style.scss';

type Card = Omit<CertificateCardProps, 'categoryLabel'>;

const card = (displayName: string, isOverarching = false, credentialId = '123456789012345678901234567890'): Card => ({
  credentialId,
  displayName,
  providerName: 'MIT OpenCourseWare',
  completedOn: '2026-08-11',
  certificateUrl: `/certificates/${displayName}`,
  isOverarching,
});

const rows: [string, string, Card[]][] = [
  ['mixed', 'Two one-line titles and one two-line title', [
    card('Data Engineering Fundamentals', true),
    card('Introduction to Data Pipelines'),
    card('Introduction to Data Engineering with Python, SQL and Cloud Tools', false, 'b2c3d4e5f60718293a4b5c6d7e8f90a1'),
  ]],
  ['one-line', 'Only one-line titles', [
    card('Data Engineering Fundamentals', true),
    card('Introduction to Data Pipelines'),
    card('Data Warehousing'),
  ]],
];

const AchievementsHarness = () => (
  <div data-harness-root className="p-4 bg-white" style={{ width: 996 }}>
    {rows.map(([name, label, cards]) => (
      <section key={name} data-harness={name} className="mb-4">
        <p className="mb-2"><code>{name}</code> {label}</p>
        <CardGrid columnSizes={{ xs: 4 }}>
          {cards.map((props) => (
            <CertificateCard key={props.certificateUrl} categoryLabel="Bootcamp" {...props} />
          ))}
        </CardGrid>
      </section>
    ))}
  </div>
);

export default AchievementsHarness;
