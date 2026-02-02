import { PropsWithChildren } from 'react';
import { Card } from 'react-native-paper';

export default function AppCard({ children }: PropsWithChildren) {
  return <Card style={{ marginBottom: 12 }}>{children}</Card>;
}
