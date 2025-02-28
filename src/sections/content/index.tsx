import { LoadingIndicator } from '@corva/ui/components';

import { DataTable } from './components';

import styles from './styles.css';

import { useGetSectionInfo } from '@/shared/hooks';

const Content = (): JSX.Element => {
  const { data, isLoading } = useGetSectionInfo();

  if (isLoading) {
    return (
      <div className={styles.container}>
        <LoadingIndicator className={styles.loading} />
      </div>
    );
  }

  return (
    <section className={styles.container}>
      <DataTable data={data} />
    </section>
  );
};

export default Content;
