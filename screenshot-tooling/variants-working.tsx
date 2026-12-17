// Throwaway: CertificateCard rebuilt on Paragon's Card, for the review's comparison renders.
import classNames from 'classnames';
import {
  Button, Card, Icon, Stack,
} from '@openedx/paragon';
import { Article } from '@openedx/paragon/icons';
import { FormattedDate, FormattedMessage } from '@openedx/frontend-base';

import type { CertificateCardProps } from '../CertificateCard';
import messages from '../messages';

const CompletedOn = ({ completedOn }: { completedOn: string }) => (
  <FormattedMessage
    {...messages.completed}
    values={{
      date: (
        <FormattedDate value={completedOn} day="numeric" month="short" year="numeric" timeZone="UTC" />
      ),
    }}
  />
);

// CertificateCard on Paragon's Card: every text uses the Paragon class named after its Figma style.
export const SemanticCard = ({
  credentialId, displayName, providerName, completedOn, isOverarching, categoryLabel,
}: CertificateCardProps) => {
  const subtitle = isOverarching ? messages.pathwayCertificate : messages.itemCertificate;

  return (
    <Card
      variant="muted"
      className={classNames({ 'bg-primary-100 border border-primary-300': isOverarching })}
    >
      <Card.Header
        // TODO: Temporary use of `mt-n3` to take up the extra top margin of the header. Remove once the related
        // Paragon issue (https://github.com/openedx/paragon/issues/3963) is resolved.
        className="mt-n3"
        size="sm"
        title={(
          <>
            <Stack direction="horizontal" gap={1} className="x-small font-weight-normal">
              <Icon src={Article} size="sm" className="text-info-800" />
              <FormattedMessage {...subtitle} values={{ categoryLabel }} />
            </Stack>
            <h3 className="h5">{displayName}</h3>
          </>
        )}
      />
      <Card.Section className="micro pt-1">
        <Stack gap={3}>
          <div>
            <div>{providerName}</div>
            <div
              // TODO: Temporary use of inline styles for the theme's black. Remove once the related Paragon issue
              // (https://github.com/openedx/paragon/issues/4623) is resolved.
              style={{ color: 'var(--pgn-color-black)' }}
            >
              <CompletedOn completedOn={completedOn} />
            </div>
          </div>
          <div>
            <Button size="sm"><FormattedMessage {...messages.viewCertificateButton} /></Button>
          </div>
        </Stack>
      </Card.Section>
      <Card.Footer
        textElement={(
          <div className="micro">
            <div><FormattedMessage {...messages.credentialId} /></div>
            <div>{credentialId}</div>
          </div>
        )}
      />
    </Card>
  );
};
