import { AppProviders } from './app/providers/AppProviders';
import { RootNavigation } from './app/navigation';

export default function Main() {
  return (
    <AppProviders>
      <RootNavigation />
    </AppProviders>
  );
}
