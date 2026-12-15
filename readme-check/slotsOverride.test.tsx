import path from 'path';
import { mergeSiteConfig, getSiteConfig, LayoutOperationTypes } from '@openedx/frontend-base';
import { catalogApp } from '@src/index';

// The runtime's own collector, loaded from the installed package's dist.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { getSlotOperations } = require(path.join(process.cwd(), 'node_modules/@openedx/frontend-base/dist/runtime/slots/utils.js'));

const HEADER_LINKS = 'org.openedx.frontend.slot.header.primaryLinks.v1';
const exampleOperation = {
  slotId: 'org.openedx.frontend.slot.catalog.homePathwayCard.v1',
  op: LayoutOperationTypes.REPLACE,
  component: () => null,
};

const countsFor = (catalogEntry: unknown, extra: unknown[] = []) => {
  mergeSiteConfig({ apps: [catalogEntry, ...extra] } as never);
  const apps = getSiteConfig().apps ?? [];
  return {
    appEntries: apps.length,
    headerLinkOps: getSlotOperations([HEADER_LINKS]).length,
    exampleOps: getSlotOperations([exampleOperation.slotId]).length,
  };
};

it('reports what each site config form registers', () => {
  const report = {
    catalogAppOwnSlots: (catalogApp.slots ?? []).map((o: { id?: string, slotId: string }) => o.id ?? o.slotId),
    asInDevConfig: countsFor({ ...catalogApp }),
    asInReadmeExamples: countsFor({ ...catalogApp, slots: [exampleOperation] }),
    keepingAppSlots: countsFor({ ...catalogApp, slots: [...(catalogApp.slots ?? []), exampleOperation] }),
    separateAppEntry: countsFor(catalogApp, [{ appId: 'org.example.app.myPlugin', slots: [exampleOperation] }]),
  };
  // eslint-disable-next-line no-console
  console.log('REPORT ' + JSON.stringify(report, null, 1));
  expect(report.asInDevConfig.headerLinkOps).toBeGreaterThan(0);
});
