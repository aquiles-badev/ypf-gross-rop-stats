import { jsonApi } from '@corva/ui/clients';

import {
  DATASET_WELL_METRICS,
  DATASET_WELL_SECTIONS,
  METRIC_KEYS,
  METRIC_TYPES,
  PROVIDER_CORVA,
  RECORD_LIMIT,
  WELL_SECTIONS,
} from '@/shared/constants';
import type { WellMetrics, WellSection } from '@/shared/models';

export const getWellSections = (assetId: number): Promise<WellSection[]> => {
  return jsonApi.getDataAppStorage(PROVIDER_CORVA, DATASET_WELL_SECTIONS, {
    query: JSON.stringify({ asset_id: assetId }),
    limit: RECORD_LIMIT,
    sort: JSON.stringify({ timestamp: 1 }),
  });
};

export const getWellMetrics = (assetId: number): Promise<WellMetrics[]> => {
  return jsonApi.getDataAppStorage(PROVIDER_CORVA, DATASET_WELL_METRICS, {
    query: JSON.stringify({
      asset_id: assetId,
      'data.type': { $in: METRIC_TYPES },
      'data.key': { $in: METRIC_KEYS },
      'data.well_section': { $in: WELL_SECTIONS },
    }),
    limit: RECORD_LIMIT,
    sort: JSON.stringify({ timestamp: -1 }),
  });
};
