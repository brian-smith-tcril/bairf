// Throwaway probe for the review of openedx/frontend-app-learning#2292. Not part of the PR.
import { screen } from '@testing-library/react';

import routes from '@src/routes';
import { mockCourseRequests, unitPath } from '@src/tests/courseware';
import { renderRoutes } from '@src/tests/render';
import { testIDs } from './sequence/Unit/ContentIFrame';

describe('probe: what a wide-screen page load opens for each stored sidebar, with no sidebar widget registered', () => {
  beforeAll(() => Promise.all([import('@src/Main'), import('@src/courseware')]));

  beforeEach(() => {
    global.innerWidth = 1400;
    global.scrollTo = jest.fn();
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  it.each([
    ['nothing stored', null],
    ['COURSE_OUTLINE stored', 'COURSE_OUTLINE'],
    ['the retired widget ID stored', 'org.openedx.frontend.widget.learning.discussionsSidebar.v1'],
    ['the legacy DISCUSSIONS stored', 'DISCUSSIONS'],
  ])('%s', async (label, stored) => {
    const fixtures = mockCourseRequests();
    const key = `sidebar.${fixtures.courseId}`;
    if (stored) {
      window.localStorage.setItem(key, JSON.stringify(stored));
    }
    renderRoutes(routes, unitPath(fixtures.courseId, fixtures.sequenceId, fixtures.unitId));
    await screen.findByTestId(testIDs.contentIFrame);
    await new Promise((resolve) => { setTimeout(resolve, 750); });

    const outline = !!screen.queryByRole('navigation', { name: 'Course outline' });
    const panels = document.querySelectorAll('[data-testid^="sidebar-"]').length;
    process.stdout.write(`PROBE | ${label} | outline open: ${outline} | widget panels: ${panels} | stored after: ${window.localStorage.getItem(key)}\n`);
  });
});
