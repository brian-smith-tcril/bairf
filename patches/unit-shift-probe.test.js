// Throwaway probe for the review of openedx/frontend-app-learning#2292. Not part of the PR; removed after the run.
import { renderHook } from '@testing-library/react';
import { WIDGETS } from '@src/constants';
import { useUnitShiftBehavior } from './useUnitShiftBehavior';
import { useSidebarSync } from './useSidebarSync';

import { setSidebarId, isSidebarClosedByUser } from '../utils/storage';

jest.mock('../utils/storage', () => ({
  setSidebarId: jest.fn(),
  isSidebarClosedByUser: jest.fn(),
}));

const courseId = 'course-123';
const NONE = process.env.PROBE_NONE === 'null' ? null : undefined;

// The provider's starting refs (SidebarContext.tsx lines 77 to 82).
const startingRefs = () => ({
  hasUserToggledRef: { current: false },
  previousUnitIdRef: { current: NONE },
  courseOutlineSetByUnitRef: { current: NONE },
  isInitialLoadRef: { current: true },
});

const report = (label, value) => process.stdout.write(`PROBE ${label} ${JSON.stringify(value, (k, v) => (v === undefined ? '<undefined>' : v))}\n`);

describe('probe: a URL with no unit, then the unit arrives', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    isSidebarClosedByUser.mockReturnValue(false);
  });

  it('course outline open, no panel available yet', () => {
    const refs = startingRefs();
    const setCurrentSidebar = jest.fn();
    const getFirstAvailablePanel = () => null;
    const { rerender } = renderHook(
      ({ unitId }) => useUnitShiftBehavior({
        unitId,
        currentSidebar: WIDGETS.COURSE_OUTLINE,
        setCurrentSidebar,
        getFirstAvailablePanel,
        courseId,
        shouldDisplayFullScreen: false,
        shouldDisplaySidebarOpen: true,
        ...refs,
      }),
      { initialProps: { unitId: NONE } },
    );
    report('A1 after the first effect with no unit', {
      isInitialLoadRef: refs.isInitialLoadRef.current,
      courseOutlineSetByUnitRef: refs.courseOutlineSetByUnitRef.current,
      setCurrentSidebarCalls: setCurrentSidebar.mock.calls,
      setSidebarIdCalls: setSidebarId.mock.calls,
    });

    rerender({ unitId: 'unit-1' });
    report('A2 after the unit arrives', {
      isInitialLoadRef: refs.isInitialLoadRef.current,
      previousUnitIdRef: refs.previousUnitIdRef.current,
      courseOutlineSetByUnitRef: refs.courseOutlineSetByUnitRef.current,
    });

    // A panel becomes available afterwards, so initialSidebar turns into it.
    const syncSetCurrentSidebar = jest.fn();
    renderHook(() => useSidebarSync({
      initialSidebar: 'DISCUSSIONS',
      currentSidebar: WIDGETS.COURSE_OUTLINE,
      setCurrentSidebar: syncSetCurrentSidebar,
      courseId,
      unitId: 'unit-1',
      shouldDisplayFullScreen: false,
      hasUserToggledRef: refs.hasUserToggledRef,
      courseOutlineSetByUnitRef: refs.courseOutlineSetByUnitRef,
    }));
    report('A3 useSidebarSync once a panel is available', {
      setCurrentSidebarCalls: syncSetCurrentSidebar.mock.calls,
    });
  });

  it('nothing open, no panel available yet, wide viewport', () => {
    const refs = startingRefs();
    const setCurrentSidebar = jest.fn();
    const getFirstAvailablePanel = () => null;
    renderHook(
      ({ unitId }) => useUnitShiftBehavior({
        unitId,
        currentSidebar: null,
        setCurrentSidebar,
        getFirstAvailablePanel,
        courseId,
        shouldDisplayFullScreen: false,
        shouldDisplaySidebarOpen: true,
        ...refs,
      }),
      { initialProps: { unitId: NONE } },
    );
    report('B1 after the first effect with no unit', {
      isInitialLoadRef: refs.isInitialLoadRef.current,
      setCurrentSidebarCalls: setCurrentSidebar.mock.calls,
      setSidebarIdCalls: setSidebarId.mock.calls,
    });
  });
});
