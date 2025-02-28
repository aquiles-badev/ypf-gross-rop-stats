import { DATETIMEPICKER_FORMAT } from '@/shared/constants';
import { SectionInfo } from '@/shared/hooks';
import { convertValue } from '@corva/ui/utils/convert';
import { isNumber, round } from 'lodash';
import moment from 'moment';

interface Column<T> {
  field: string;
  name: string;
  formatValue: (data: T) => string | number | null;
}

export const COLUMNS: Column<SectionInfo>[] = [
  {
    field: 'well_section',
    name: 'Well Section',
    formatValue: data => data?.wellSection,
  },
  {
    field: 'start_depth',
    name: 'Start Depth (m)',
    formatValue: data =>
      isNumber(data?.startDepth) ? convertValue(data?.startDepth, 'length', 'ft', 'm', 2) : null,
  },
  {
    field: 'end_depth',
    name: 'End Depth (m)',
    formatValue: data =>
      isNumber(data?.endDepth) ? convertValue(data?.endDepth, 'length', 'ft', 'm', 2) : null,
  },
  {
    field: 'start_time',
    name: 'Start Time',
    formatValue: data =>
      isNumber(data?.startTime) ? moment.unix(data?.startTime).format(DATETIMEPICKER_FORMAT) : null,
  },
  {
    field: 'end_time',
    name: 'End Time',
    formatValue: data =>
      isNumber(data?.endTime) ? moment.unix(data?.endTime).format(DATETIMEPICKER_FORMAT) : null,
  },
  {
    field: 'drilled_feet',
    name: 'Drilled Depth (m)',
    formatValue: data =>
      isNumber(data?.drilledFeet) ? convertValue(data?.drilledFeet, 'length', 'ft', 'm', 2) : null,
  },
  {
    field: 'gross_time',
    name: 'Gross Time (h)',
    formatValue: data => (isNumber(data?.grossTime) ? round(data?.grossTime / 3600, 2) : null),
  },
  {
    field: 'rop_gross',
    name: 'Gross ROP (m/h)',
    formatValue: data =>
      isNumber(data?.grossRop)
        ? round(convertValue(data?.grossRop, 'fluidVelocity', 'ft/min', 'm/min') / 60, 2)
        : null,
  },
];
