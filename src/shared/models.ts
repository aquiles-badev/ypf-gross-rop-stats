/* eslint-disable camelcase */

import { METRIC_KEYS, METRIC_TYPES, WELL_SECTIONS } from '@/shared/constants';

export type AppSettings = { selectedWellId?: number };

export type Well = {
  id?: string;
  asset_id?: number;
  name?: string;
};

export type DrillSection = (typeof WELL_SECTIONS)[number];

export type WellSection = {
  _id: string;
  version: number;
  provider: string;
  collection: string;
  timestamp: number;
  asset_id: number;
  data: {
    pre_set: boolean;
    name: DrillSection;
    diameter: number;
    bottom_depth: number;
    ur_diameter: number;
    top_depth: number;
    metrics_start_time: number;
    metrics_end_time: number;
    start_time: number;
    end_time: number;
    start_time_manual_override?: number;
    end_time_manual_override?: number;
  };
  _pre_id: number;
  company_id: number;
};

export type MetricKey = (typeof METRIC_KEYS)[number];
export type MetricType = (typeof METRIC_TYPES)[number];

export type WellMetrics = {
  _id: string;
  collection: string;
  timestamp: number;
  company_id: number;
  data: {
    value: number;
    key: MetricKey;
    type: MetricType;
    segment: unknown;
    company_id: number;
    program_id: number;
    rig_id: number;
    asset_id: number;
    pad_id: null;
    well_section: DrillSection;
  };
  metadata: {
    timezone: string;
  };
  asset_id: number;
};
