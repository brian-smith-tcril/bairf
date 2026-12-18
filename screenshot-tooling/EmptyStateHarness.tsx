// Throwaway: renders the empty state of the achievements tab as the PR has it and as a Paragon Card, at the
// width of the Figma frame, and a row of the certificate-like icons Paragon ships.
import { Card, Icon } from '@openedx/paragon';
import {
  Award, BadgeIcon, CardMembership, Grade, MilitaryTech, School, Verified, VerifiedBadge, WorkspacePremium,
} from '@openedx/paragon/icons';
import type { ReactNode } from 'react';

import { PathwayAchievements } from '../PathwayAchievements';

import '@src/style.scss';

const Heading = () => <h1 className="h2 mb-4">Your achievements</h1>;

// The PR's NoAchievements at 6e408903bb, copied, since the real one now carries the suggestion
const PrEmpty = () => (
  <>
    <Heading />
    <div className="d-flex flex-column align-items-center justify-content-center text-center bg-light-200 py-5 px-3">
      <Icon src={CardMembership} size="lg" className="text-info-800 mb-3" />
      <p className="h4 mb-0">No achievements earned yet.</p>
    </div>
  </>
);

const CardEmpty = ({ sectionClassName, iconClassName, textClassName = 'h4' }: { sectionClassName: string; iconClassName: string; textClassName?: string }) => (
  <>
    <Heading />
    <Card variant="muted">
      <Card.Section className={sectionClassName}>
        <Icon src={CardMembership} size="lg" className={iconClassName} />
        <h2 className={textClassName}>No achievements earned yet.</h2>
      </Card.Section>
    </Card>
  </>
);

const icons = {
  CardMembership, WorkspacePremium, MilitaryTech, Award, VerifiedBadge, Verified, Grade, School, BadgeIcon,
};

const Icons = () => (
  <div className="d-flex">
    {Object.entries(icons).map(([name, src]) => (
      <div key={name} data-icon={name} className="text-center mr-4">
        <Icon src={src} size="lg" className="text-info-800" />
        <div className="x-small">{name}</div>
      </div>
    ))}
  </div>
);

const variants: [string, string, ReactNode][] = [
  ['pr', 'NoAchievements as in the PR at 6e408903bb (a copy)', <PrEmpty />],
  ['suggestion', 'The real PathwayAchievements with no achievements, with the suggestion applied: card-tall with h2.h3', <PathwayAchievements achievements={[]} categoryLabel="Bootcamp" />],
  ['figma-padding', 'The suggestion with py-5.5 in place of py-5', <CardEmpty sectionClassName="text-center py-5.5" iconClassName="text-info-800 mx-auto mb-3" textClassName="h3" />],
  ['card', 'Card variant="muted" > Card.Section.text-center > Icon lg .text-info-800.mx-auto + h2.h4', <CardEmpty sectionClassName="text-center" iconClassName="text-info-800 mx-auto" />],
  ['card-gap', 'The same with mb-3 on the Icon', <CardEmpty sectionClassName="text-center" iconClassName="text-info-800 mx-auto mb-3" />],
  ['card-tall', 'The same with py-5 on the Card.Section', <CardEmpty sectionClassName="text-center py-5" iconClassName="text-info-800 mx-auto mb-3" />],
  ['icons', 'Paragon icons at size="lg" with text-info-800', <Icons />],
];

const EmptyStateHarness = () => (
  <div data-harness-root className="p-4 bg-white" style={{ width: 1152 }}>
    {variants.map(([name, label, content]) => (
      <section key={name} data-harness={name} className="mb-5">
        <p className="mb-2 small"><code>{name}</code> {label}</p>
        {content}
      </section>
    ))}
  </div>
);

export default EmptyStateHarness;
