export const PROVIDER_CORVA = 'corva';

export const DATASET_WELL_SECTIONS = 'data.well-sections';
export const DATASET_WELL_METRICS = 'metrics';

export const RECORD_LIMIT = 10000;

export const WELL_SECTIONS = [
  'Surface',
  'Intermediate',
  'Production Vertical',
  'Production Curve',
  'Production Lateral',
] as const;
export const METRIC_KEYS = ['drilled_feet', 'gross_time', 'rop_gross'] as const;
export const METRIC_TYPES = ['well_section'] as const;

export const DATETIMEPICKER_FORMAT = 'MMM D, YYYY HH:mm';
