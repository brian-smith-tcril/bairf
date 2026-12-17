// Throwaway: renders each CertificateCard variant with the two cards of the Figma frame and one long title.
import type { ComponentType } from 'react';
import { CardGrid } from '@openedx/paragon';

import type { CertificateCardProps } from '../CertificateCard';
import { SemanticCard, VisualCard } from './variants';

import '@src/style.scss';

const cards = [
  {
    credentialId: '123456789012345678901234567890',
    displayName: 'Data Engineering Fundamentals',
    providerName: 'MIT OpenCourseWare',
    completedOn: '2026-08-11',
    certificateUrl: '/certificates/1',
    isOverarching: true,
  },
  {
    credentialId: '123456789012345678901234567890',
    displayName: 'Introduction to Data Pipelines',
    providerName: 'MIT OpenCourseWare',
    completedOn: '2026-08-11',
    certificateUrl: '/certificates/2',
    isOverarching: false,
  },
  {
    credentialId: 'b2c3d4e5f60718293a4b5c6d7e8f90a1',
    displayName: 'Introduction to Data Engineering with Python, SQL and Cloud Tools',
    providerName: 'MIT OpenCourseWare',
    completedOn: '2026-07-02',
    certificateUrl: '/certificates/3',
    isOverarching: false,
  },
];

const variants: [string, string, ComponentType<CertificateCardProps>][] = [
  ['semantic', 'Every text uses the Paragon class named after its Figma style', SemanticCard],
  ['visual', 'The Figma pixel sizes, with a custom size where no Paragon class gives it', VisualCard],
];

const AchievementsHarness = () => (
  <div data-harness-root className="p-4 bg-white" style={{ width: 996 }}>
    {variants.map(([name, label, Component]) => (
      <section key={name} data-harness={name} className="mb-4">
        <p className="mb-2"><code>{name}</code> {label}</p>
        {/* The two cards of the Figma frame in one row; the long title in a row of its own, so it does not stretch them */}
        <CardGrid columnSizes={{ xs: 4 }}>
          {cards.slice(0, 2).map((card) => (
            <Component key={card.certificateUrl} categoryLabel="Bootcamp" {...card} />
          ))}
        </CardGrid>
        <CardGrid columnSizes={{ xs: 4 }}>
          {cards.slice(2).map((card) => (
            <Component key={card.certificateUrl} categoryLabel="Bootcamp" {...card} />
          ))}
        </CardGrid>
      </section>
    ))}
  </div>
);

export default AchievementsHarness;
