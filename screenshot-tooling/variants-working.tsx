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

// Card's slots, plus only the utility classes the design needs.
// The label sits above the name inside the Header's title, as the catalog's CatalogCardTitle does with the org.
export const SlotsUtilitiesCard = ({
  credentialId, displayName, providerName, completedOn, isOverarching, categoryLabel,
}: CertificateCardProps) => {
  const subtitle = isOverarching ? messages.pathwayCertificate : messages.itemCertificate;

  return (
    <Card
      variant="muted"
      className={classNames({ 'bg-primary-100 border border-primary-300': isOverarching })}
    >
      <Card.Header
        size="sm"
        title={(
          <>
            <Stack direction="horizontal" gap={1} className="small font-weight-normal">
              <Icon src={Article} className="text-info-800" />
              <FormattedMessage {...subtitle} values={{ categoryLabel }} />
            </Stack>
            <h3 className="h4">{displayName}</h3>
          </>
        )}
      />
      <Card.Section className="small pt-0">
        <Stack gap={4}>
          <div>
            <div className="text-gray-500">{providerName}</div>
            <div><CompletedOn completedOn={completedOn} /></div>
          </div>
          <div>
            <Button><FormattedMessage {...messages.viewCertificateButton} /></Button>
          </div>
        </Stack>
      </Card.Section>
      <Card.Footer
        textElement={(
          <>
            <div><FormattedMessage {...messages.credentialId} /></div>
            <div>{credentialId}</div>
          </>
        )}
      />
    </Card>
  );
};
