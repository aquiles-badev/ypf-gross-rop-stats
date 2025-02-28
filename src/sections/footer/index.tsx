import moment from 'moment';
import { useMemo } from 'react';

import styles from './styles.css';

import { useAppStore } from '@/shared/context';
import { DATETIMEPICKER_FORMAT } from '@/shared/constants';

const Footer = (): JSX.Element => {
  const timestamp = useAppStore('timestamp');
  const formattedTimestamp = useMemo(
    () => (timestamp ? moment.unix(timestamp).format(DATETIMEPICKER_FORMAT) : ''),
    [timestamp]
  );

  return (
    <footer className={styles.container}>
      <div className={styles.updateTag}>
        <span>{`Last update: ${formattedTimestamp}`}</span>
      </div>
    </footer>
  );
};

export default Footer;
