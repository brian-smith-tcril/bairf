import {
  getAuthenticatedHttpClient, getSiteConfig, mergeSiteConfig, setSiteConfig,
} from '@openedx/frontend-base';
import '@testing-library/jest-dom';
import {
  act, screen, waitFor, within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Factory } from 'rosie';
import MockAdapter from 'axios-mock-adapter';

import { dashboardRole } from '@src/constants';
import { courseHomeMetaQuery } from '@src/course-home/data/apiHooks';
import routes from '@src/routes';
import { mockLocation } from '@src/tests/location';
import { renderBrowserRoutes } from '@src/tests/render';
import { addSlotOperations } from '@src/tests/slots';
import { sequenceNavigationSlotOperation } from '@src/widgets/SequenceNavigation';
import tabMessages from '../tab-page/messages';

import { getSequenceForUnitDeprecatedUrl } from './data/api';
import { coursewareMetadataQuery, minimalCourseOutlineQuery } from './data/apiHooks';
import { buildSimpleCourseBlocks, buildBinaryCourseBlocks } from '../shared/data/__factories__/courseBlocks.factory';
import { appendBrowserTimezoneToUrl } from '../utils';
import { buildOutlineFromBlocks } from './data/__factories__/learningSequencesOutline.factory';

// NOTE: Because the unit creates an iframe, we choose to mock it out as its rendering isn't
// pertinent to this test.  Instead, we render a simple div that displays the properties we expect
// to have been passed into the component.  Separate tests can handle unit rendering, but this
// proves that the component is rendered and receives the correct props.  We probably COULD render
// Unit.jsx and its iframe in this test, but it's already complex enough.

let mockRenderUnitNav = false;
jest.mock(
  './course/sequence/Unit',
  // eslint-disable-next-line react/prop-types
  () => function Unit({ courseId, id, renderUnitNavigation }) {
    return (
      <div className="fake-unit">
        Unit Contents {courseId} {id}
        {mockRenderUnitNav && renderUnitNavigation ? renderUnitNavigation() : null}
      </div>
    );
  },
);

// The legacy app's test client turns retries off for every query; here each query carries the policy itself, so the suite turns it off there.
jest.mock('@src/queryClient', () => {
  const actual = jest.requireActual('@src/queryClient');
  return { ...actual, queryDefaults: { ...actual.queryDefaults, retry: false } };
});

// The legacy app pushes onto frontend-platform's history; here the push goes to the browser's, which the router reads when it is created.
const history = {
  push: (path) => {
    window.history.pushState({}, '', `/learning${path}`);
  },
};

// ---- review probe (throwaway, not part of the PR): record what SidebarProvider hands useUnitShiftBehavior ----
const mockShiftCalls = [];
const mockProviderIds = new WeakMap();
let mockNextProviderId = 1;
let mockLastParams = null;
jest.mock('./course/sidebar/hooks/useUnitShiftBehavior', () => {
  const actual = jest.requireActual('./course/sidebar/hooks/useUnitShiftBehavior');
  return {
    ...actual,
    useUnitShiftBehavior: (params) => {
      if (!mockProviderIds.has(params.isInitialLoadRef)) {
        mockProviderIds.set(params.isInitialLoadRef, mockNextProviderId);
        mockNextProviderId += 1;
      }
      mockLastParams = params;
      mockShiftCalls.push({
        provider: mockProviderIds.get(params.isInitialLoadRef),
        unitId: params.unitId === undefined ? '<undefined>' : params.unitId,
        isInitialLoadRef: params.isInitialLoadRef.current,
        outlineSetByUnit: params.courseOutlineSetByUnitRef.current === undefined ? '<undefined>' : params.courseOutlineSetByUnitRef.current,
        currentSidebar: params.currentSidebar,
        fullScreen: params.shouldDisplayFullScreen,
      });
      return actual.useUnitShiftBehavior(params);
    },
  };
});

describe('review probe', () => {
  let axiosMock;
  let queryClient;
  let router;
  let pathnames;

  // This is a standard set of data that can be used in CoursewareContainer tests.
  // By default, `setUpMockRequests()` will configure the mock LMS API to return use this data.
  // Certain test cases override these in order to test with special blocks/metadata.
  const defaultCourseMetadata = Factory.build('courseMetadata');
  const defaultCourseHomeMetadata = Factory.build('courseHomeMetadata');
  const defaultCourseId = defaultCourseMetadata.id;
  const defaultUnitBlocks = [
    Factory.build(
      'block',
      { type: 'vertical' },
      { courseId: defaultCourseId },
    ),
    Factory.build(
      'block',
      { type: 'vertical' },
      { courseId: defaultCourseId },
    ),
    Factory.build(
      'block',
      { type: 'vertical' },
      { courseId: defaultCourseId },
    ),
  ];
  const {
    courseBlocks: defaultCourseBlocks,
    sequenceBlocks: [defaultSequenceBlock],
    sectionBlocks: [defaultSectionBlock],
  } = buildSimpleCourseBlocks(
    defaultCourseId,
    defaultCourseHomeMetadata.title,
    { unitBlocks: defaultUnitBlocks },
  );

  // The lazy routes' first load compiles the tab page and the container, which can outlast findBy's timeout.
  beforeAll(() => Promise.all([import('@src/Main'), import('.')]));

  beforeEach(() => {
    axiosMock = new MockAdapter(getAuthenticatedHttpClient());
    // A redirect to the course home renders the outline tab, which asks for its own data.
    axiosMock.onGet(new RegExp(`${getSiteConfig().lmsBaseUrl}/api/course_home/outline/*`)).reply(200, Factory.build('outlineTabData'));
  });

  afterEach(() => {
    mockRenderUnitNav = false;
    router.dispose();
  });

  function setUpMockRequests(options = {}) {
    // If we weren't given course blocks or metadata, use the defaults.
    const courseBlocks = options.courseBlocks || defaultCourseBlocks;
    const courseOutline = buildOutlineFromBlocks(courseBlocks);
    const courseMetadata = options.courseMetadata || defaultCourseMetadata;
    const courseHomeMetadata = options.courseHomeMetadata || defaultCourseHomeMetadata;
    const courseId = courseMetadata.id;
    // If we weren't given a list of sequence metadatas for URL mocking,
    // then construct it ourselves by looking at courseBlocks.
    const sequenceMetadatas = options.sequenceMetadatas || (
      Object.values(courseBlocks.blocks)
        .filter(block => block.type === 'sequential')
        .map(sequenceBlock => Factory.build(
          'sequenceMetadata',
          {},
          {
            courseId,
            sequenceBlock,
            unitBlocks: sequenceBlock.children.map(unitId => courseBlocks.blocks[unitId]),
          },
        ))
    );

    const learningSequencesUrlRegExp = new RegExp(`${getSiteConfig().lmsBaseUrl}/api/learning_sequences/v1/course_outline/*`);
    axiosMock.onGet(learningSequencesUrlRegExp).reply(200, courseOutline);

    const courseMetadataUrl = appendBrowserTimezoneToUrl(`${getSiteConfig().lmsBaseUrl}/api/courseware/course/${courseId}`);
    axiosMock.onGet(courseMetadataUrl).reply(200, courseMetadata);

    const courseHomeMetadataUrl = appendBrowserTimezoneToUrl(`${getSiteConfig().lmsBaseUrl}/api/course_home/course_metadata/${courseId}`);
    axiosMock.onGet(courseHomeMetadataUrl).reply(200, courseHomeMetadata);

    sequenceMetadatas.forEach(sequenceMetadata => {
      const sequenceMetadataUrl = `${getSiteConfig().lmsBaseUrl}/api/courseware/sequence/${sequenceMetadata.item_id}`;
      axiosMock.onGet(sequenceMetadataUrl).reply(200, sequenceMetadata);
      const proctoredExamApiUrl = `${getSiteConfig().lmsBaseUrl}/api/edx_proctoring/v1/proctored_exam/attempt/course_id/${courseId}/content_id/${sequenceMetadata.item_id}?is_learning_mfe=true`;
      axiosMock.onGet(proctoredExamApiUrl).reply(200, { exam: {}, active_attempt: {} });
    });

    // Set up handlers for noticing when units are in the sequence spot
    const courseBlocksUrlRegExp = new RegExp(`${getSiteConfig().lmsBaseUrl}/api/courses/v2/blocks/*`);
    axiosMock.onGet(courseBlocksUrlRegExp).reply(200, courseBlocks);
    Object.values(courseBlocks.blocks)
      .filter(block => block.type === 'vertical')
      .forEach(unitBlock => {
        const sequenceMetadataUrl = `${getSiteConfig().lmsBaseUrl}/api/courseware/sequence/${unitBlock.id}`;
        axiosMock.onGet(sequenceMetadataUrl).reply(422, {});
      });

    // The outline sidebar (rendered via its trigger) fetches these at render.
    const navigationUrlRegExp = new RegExp(`${getSiteConfig().lmsBaseUrl}/api/course_home/v1/navigation/*`);
    axiosMock.onGet(navigationUrlRegExp).reply(200, courseBlocks);
    const sidebarTogglesUrlRegExp = new RegExp(`${getSiteConfig().lmsBaseUrl}/courses/.*/courseware-navigation-sidebar/toggles/`);
    axiosMock.onGet(sidebarTogglesUrlRegExp).reply(200, { enable_completion_tracking: true });
  }

  // Renders the route array at the browser's address, and records every pathname the router is at from then on.
  function renderRouteArray(tree = routes) {
    const rendered = renderBrowserRoutes(tree);
    ({ queryClient, router } = rendered);
    pathnames = [router.state.location.pathname];
    router.subscribe(({ location }) => {
      if (location.pathname !== pathnames.at(-1)) {
        pathnames.push(location.pathname);
      }
    });
    return rendered;
  }

  async function loadContainer(tree) {
    const { container } = renderRouteArray(tree);
    // Wait for the page spinner to be removed, such that we can wait for our main
    // content to load before making any assertions.
    await screen.findByRole('status');
    await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument());
    return container;
  }

  describe('probe: does the sidebar provider see a URL with no unit', () => {
    const courseId = defaultCourseId;
    const sequenceBlock = defaultSequenceBlock;
    const unitBlocks = defaultUnitBlocks;
    const late = (body) => () => new Promise((resolve) => { setTimeout(() => resolve([200, body]), 300); });
    const sequenceMetadata = Factory.build('sequenceMetadata', {}, { courseId, unitBlocks, sequenceBlock });
    const sequenceUrl = () => `${getSiteConfig().lmsBaseUrl}/api/courseware/sequence/${sequenceMetadata.item_id}`;
    const courseMetadataUrl = () => appendBrowserTimezoneToUrl(`${getSiteConfig().lmsBaseUrl}/api/courseware/course/${courseId}`);
    const courseHomeMetadataUrl = () => appendBrowserTimezoneToUrl(`${getSiteConfig().lmsBaseUrl}/api/course_home/course_metadata/${courseId}`);

    const shorten = (text) => {
      let out = String(text).split(courseId).join('COURSE').split(sequenceBlock.id).join('SEQ')
        .split(defaultSectionBlock.id).join('SECTION');
      unitBlocks.forEach((block, index) => { out = out.split(block.id).join(`UNIT${index}`); });
      return out;
    };

    beforeEach(() => {
      global.scrollTo = jest.fn();
      window.localStorage.clear();
      window.innerWidth = Number(process.env.PROBE_WIDTH || 1024);
      window.dispatchEvent(new Event('resize'));
      window.sessionStorage.clear();
      mockShiftCalls.length = 0;
      mockLastParams = null;
      setUpMockRequests({ sequenceMetadatas: [sequenceMetadata] });
    });

    const run = async (label, path) => {
      history.push(path);
      const container = await loadContainer();
      await waitFor(() => expect(container.querySelector('.fake-unit')).toHaveTextContent('Unit Contents'));
      // let the effects after the last render settle
      await act(async () => { await new Promise((resolve) => { setTimeout(resolve, 100); }); });
      const lines = [];
      let previous = '';
      let repeats = 0;
      mockShiftCalls.forEach((call) => {
        const line = shorten(JSON.stringify(call));
        if (line === previous) { repeats += 1; return; }
        if (repeats) { lines.push(`      (same again x${repeats})`); repeats = 0; }
        lines.push(`    ${line}`);
        previous = line;
      });
      if (repeats) { lines.push(`      (same again x${repeats})`); }
      const end = mockLastParams && {
        isInitialLoadRef: mockLastParams.isInitialLoadRef.current,
        previousUnitIdRef: mockLastParams.previousUnitIdRef.current,
        outlineSetByUnit: mockLastParams.courseOutlineSetByUnitRef.current === undefined ? '<undefined>' : mockLastParams.courseOutlineSetByUnitRef.current,
      };
      process.stdout.write(`PROBE ${label}\n  pathnames ${shorten(JSON.stringify(pathnames))}\n  calls to useUnitShiftBehavior, in order (values as the render saw them):\n${lines.join('\n')}\n  refs at the end ${shorten(JSON.stringify(end))}\n`);
    };

    it('S1 sequence URL, every request answered at once', async () => {
      await run('S1 sequence URL, every request answered at once', `/course/${courseId}/${sequenceBlock.id}`);
    });

    it('S2 sequence URL, the sequence metadata answered 300ms late', async () => {
      axiosMock.onGet(sequenceUrl()).reply(late(sequenceMetadata));
      await run('S2 sequence URL, sequence metadata 300ms late', `/course/${courseId}/${sequenceBlock.id}`);
    });

    it('S3 sequence URL, the two course metadata requests answered 300ms late', async () => {
      axiosMock.onGet(courseMetadataUrl()).reply(late(defaultCourseMetadata));
      axiosMock.onGet(courseHomeMetadataUrl()).reply(late(defaultCourseHomeMetadata));
      await run('S3 sequence URL, course metadata 300ms late', `/course/${courseId}/${sequenceBlock.id}`);
    });

    it('S4 course root URL with a resume block', async () => {
      axiosMock.onGet(`${getSiteConfig().lmsBaseUrl}/api/courseware/resume/${courseId}`).reply(200, {
        sectionId: sequenceBlock.id,
        unitId: unitBlocks[1].id,
      });
      await run('S4 course root URL with a resume block', `/course/${courseId}`);
    });
  });
});
