import { PropsWithChildren } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { Provider as PaperProvider } from 'react-native-paper';
import { store } from '../store';
import { appTheme } from '../theme';

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ReduxProvider store={store}>
      <PaperProvider theme={appTheme}>
        {children}
      </PaperProvider>
    </ReduxProvider>
  );
}
