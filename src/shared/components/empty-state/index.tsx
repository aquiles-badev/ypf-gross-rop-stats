import { useEffect, useState } from 'react';
import { EmptyAppView, LoadingIndicator } from '@corva/ui/components';

import styles from './styles.css';

const EmptyView = (): JSX.Element => {
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className={styles.container}>
        <LoadingIndicator />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <EmptyAppView title="Please select a well" />
    </div>
  );
};

export default EmptyView;
