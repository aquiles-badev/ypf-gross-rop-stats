import { QueryObserverResult, useQuery } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo } from 'react';
import moment from 'moment';

import { useAppStore } from '@/shared/context';
import { getWellMetrics, getWellSections } from '@/shared/network';
import { DrillSection } from '@/shared/models';

export type SectionInfo = {
  wellSection?: DrillSection;
  startDepth?: number | null;
  endDepth?: number | null;
  startTime?: number | null;
  endTime?: number | null;
  drilledFeet?: number | null;
  grossTime?: number | null;
  grossRop?: number | null;
};

type NetworkHook<T> = {
  data: T;
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
  refetchAll: () => Promise<[QueryObserverResult, QueryObserverResult]>;
};

const useGetSectionInfo = (): NetworkHook<SectionInfo[]> => {
  const assetId = useAppStore('assetId');
  const setTimestamp = useAppStore('setTimestamp');

  const {
    data: metricData = [],
    isLoading: metricLoading,
    isError: metricError,
    isSuccess: metricSuccess,
    refetch: metricRefetch,
  } = useQuery({
    queryKey: ['get-well-metrics', assetId],
    queryFn: () => getWellMetrics(assetId),
    refetchInterval: 5 * 60 * 1000,
  });

  const {
    data: sectionData = [],
    isLoading: sectionLoading,
    isError: sectionError,
    isSuccess: sectionSuccess,
    refetch: sectionRefetch,
  } = useQuery({
    queryKey: ['get-well-sections', assetId],
    queryFn: () => getWellSections(assetId),
    refetchInterval: 5 * 60 * 1000,
  });

  const data = useMemo(
    () =>
      sectionData.map(section => ({
        wellSection: section?.data?.name,
        startDepth: section?.data?.top_depth,
        endDepth: section?.data?.bottom_depth,
        startTime:
          section?.data?.start_time_manual_override ||
          section?.data?.start_time ||
          section?.data?.metrics_start_time,
        endTime:
          section?.data?.end_time_manual_override ||
          section?.data?.end_time ||
          section?.data?.metrics_end_time,
        drilledFeet: metricData.find(
          datum =>
            datum?.data?.key === 'drilled_feet' && datum?.data?.well_section === section?.data?.name
        )?.data?.value,
        grossTime: metricData.find(
          datum =>
            datum?.data?.key === 'gross_time' && datum?.data?.well_section === section?.data?.name
        )?.data?.value,
        grossRop: metricData.find(
          datum =>
            datum?.data?.key === 'rop_gross' && datum?.data?.well_section === section?.data?.name
        )?.data?.value,
      })) as SectionInfo[],
    [metricData, sectionData]
  );

  const isLoading = metricLoading || sectionLoading;
  const isError = metricError || sectionError;
  const isSuccess = metricSuccess || sectionSuccess;

  const refetchAll = useCallback(() => {
    return Promise.all([metricRefetch(), sectionRefetch()]);
  }, [metricRefetch, sectionRefetch]);

  useEffect(() => {
    if (isSuccess) {
      setTimestamp(moment().unix());
    }
  }, [isSuccess, metricData, sectionData]);

  return { data, isLoading, isError, isSuccess, refetchAll };
};

export default useGetSectionInfo;
