import { Table, TableCell, TableBody, TableHead, TableRow } from '@corva/ui/components';
import cls from 'classnames';

import { COLUMNS } from './constants';

import styles from './styles.css';

import { SectionInfo } from '@/shared/hooks';

type DataTableProps = {
  data: SectionInfo[];
};

const DataTable = ({ data }: DataTableProps): JSX.Element => {
  return (
    <Table>
      <TableHead>
        <TableRow>
          {COLUMNS.map((column, idx) => (
            <TableCell
              key={column.field}
              className={cls(styles.header, { [styles.alignRight]: idx !== 0 })}
            >
              {column.name}
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map(datum => (
          <TableRow key={datum.wellSection}>
            {COLUMNS.map((column, idx) => (
              <TableCell
                key={`${datum.wellSection}-${column.field}`}
                className={cls({
                  [styles.header]: idx === 0,
                  [styles.value]: idx !== 0,
                })}
              >
                {column.formatValue(datum)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default DataTable;
