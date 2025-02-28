import { useEffect, useState } from 'react';
import { set } from 'lodash';
import { AppHeader } from '@corva/ui/components';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import styles from './App.css';

import { Content, Footer } from '@/sections';
import { EmptyState } from '@/shared/components';
import { AppStoreProvider } from '@/shared/context';
import { AppSettings, Well } from '@/shared/models';

type AppProps = {
  appHeaderProps: {
    [key: string]: any;
  };
  well?: Well;
  onSettingChange: (key: keyof AppSettings, value: any) => void;
};

function AppContent({ appHeaderProps, well }: AppProps): JSX.Element {
  const [headerProps, setHeaderProps] = useState(appHeaderProps);

  useEffect(() => {
    const wellId = well?.id ? parseInt(well?.id, 10) : null;
    const hp = { ...headerProps };
    set(hp, 'app.settings.wellId', wellId);
    setHeaderProps(hp);
  }, [well?.id]);

  if (!headerProps?.app?.settings?.wellId) {
    return <EmptyState />;
  }

  return (
    <div className={styles.container}>
      <AppHeader {...headerProps} />
      <main className={styles.main}>
        <Content />
        <Footer />
      </main>
    </div>
  );
}

function App(props: AppProps): JSX.Element {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <AppStoreProvider well={props?.well}>
        <AppContent {...props} />
      </AppStoreProvider>
    </QueryClientProvider>
  );
}

// Important: Do not change root component default export (App.js). Use it as container
//  for your App. It's required to make build and zip scripts work as expected;
export default App;
