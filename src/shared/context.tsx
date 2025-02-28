/* eslint-disable camelcase */
/* eslint-disable @typescript-eslint/ban-ts-comment */
import createStore, { StoreApi, UseBoundStore } from 'zustand';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import type { Well } from '@/shared/models';

type AppStoreProps = {
  well?: Well;
  children: ReactNode;
};

type AppStore = {
  assetId: number;
  timestamp?: number;
  setAssetId: (assetId: number) => void;
  setTimestamp: (timestamp: number) => void;
};

const AppStoreContext = createContext(null);

export const AppStoreProvider = ({ children, well }: AppStoreProps): JSX.Element => {
  const [store] = useState(() =>
    createStore<AppStore>(set => ({
      assetId: well?.asset_id,
      timestamp: undefined,
      setAssetId: (assetId: number) => set(() => ({ assetId })),
      setTimestamp: (timestamp: number) => set(() => ({ timestamp })),
    }))
  );

  const setAssetId = store(state => state.setAssetId);

  useEffect(() => {
    setAssetId(well?.asset_id);
  }, [well?.asset_id]);

  return <AppStoreContext.Provider value={store}>{children}</AppStoreContext.Provider>;
};

export const useAppStore = <T extends keyof AppStore>(selector: T): AppStore[T] => {
  const store = useContext(AppStoreContext) as UseBoundStore<StoreApi<AppStore>>;

  if (!store) {
    throw new Error('Missing AppStoreProvider');
  }

  // @ts-ignore
  return store(state => state[selector]);
};
