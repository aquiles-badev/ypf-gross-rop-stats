import { AppHeader, EmptyAppView } from '@corva/ui/components';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import styles from './App.css';

import { Content, Footer } from '@/sections';
import { AppStoreProvider } from '@/shared/context';
import { AppSettings, Well } from '@/shared/models';

type AppProps = {
  appHeaderProps: {
    [key: string]: any;
  };
  well?: Well;
  onSettingChange: (key: keyof AppSettings, value: any) => void;
};

function AppContent({ appHeaderProps }: AppProps): JSX.Element {
  if (!appHeaderProps?.app?.settings?.wellId) {
    return (
      <div className={styles.container}>
        <EmptyAppView title="Please select a well" />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <AppHeader {...appHeaderProps} />
      <main className={styles.main}>
        <Content />
        <Footer />
      </main>
    </div>
  );
}

function App(props: AppProps): JSX.Element {
  const queryClient = new QueryClient();
  console.log(props);

  return (
    <QueryClientProvider client={queryClient}>
      <AppStoreProvider well={props?.well} onSettingChange={props.onSettingChange}>
        <AppContent {...props} />
      </AppStoreProvider>
    </QueryClientProvider>
  );
}

// Important: Do not change root component default export (App.js). Use it as container
//  for your App. It's required to make build and zip scripts work as expected;
export default App;
