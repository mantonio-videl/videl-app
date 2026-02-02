import { useEffect, useState } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import dayjs from 'dayjs';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming
} from 'react-native-reanimated';
import AppCard from '../components/ui/AppCard';
import kpis from '../mocks/kpis.json';
import activity from '../mocks/recentActivity.json';

const Victory: any = require('victory-native');

type Kpi = {
  id: string;
  label: string;
  value: number;
  trend: 'up' | 'down';
};

type Activity = {
  id: string;
  text: string;
  minutesAgo: number;
};

export function HomeScreen() {
  const [kpisData, setKpisData] = useState<Kpi[]>([]);
  const [activityData, setActivityData] = useState<Activity[]>([]);

  const kpisOpacity = useSharedValue(0);
  const chartOpacity = useSharedValue(0);
  const activityOpacity = useSharedValue(0);

  useEffect(() => {
    setKpisData(kpis as Kpi[]);
    setActivityData(activity as Activity[]);

    kpisOpacity.value = withTiming(1, { duration: 350 });
    chartOpacity.value = withTiming(1, { duration: 550 });
    activityOpacity.value = withTiming(1, { duration: 750 });
  }, []);

  const fadeUp = (opacity: any) =>
    useAnimatedStyle(() => ({
      opacity: opacity.value,
      transform: [{ translateY: 6 }]
    }));

  const chartData = kpisData.map((item, index) => ({
    x: index + 1,
    y: item.value
  }));

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text variant="titleLarge" style={styles.title}>
          Início
        </Text>
        <Text variant="bodySmall" style={styles.subtitle}>
          Visão geral das operações • {dayjs().format('DD/MM/YYYY')}
        </Text>
      </View>

      <Animated.View style={[styles.kpiGrid, fadeUp(kpisOpacity)]}>
        {kpisData.map(item => (
          <View key={item.id} style={styles.kpiItem}>
            <AppCard>
              <Text variant="labelSmall" style={styles.kpiLabel}>
                {item.label}
              </Text>
              <Text variant="titleMedium" style={styles.kpiValue}>
                {item.value}
              </Text>
            </AppCard>
          </View>
        ))}
      </Animated.View>

      <Animated.View style={[styles.section, fadeUp(chartOpacity)]}>
        <Text variant="titleMedium" style={styles.sectionTitle}>
          Desempenho
        </Text>
        <AppCard>
          <Victory.VictoryChart
            height={200}
            padding={{ top: 16, left: 44, right: 16, bottom: 32 }}
          >
            <Victory.VictoryAxis
              style={{
                tickLabels: { fill: '#94a3b8', fontSize: 10 },
                axis: { stroke: '#e5e7eb' }
              }}
            />
            <Victory.VictoryAxis
              dependentAxis
              style={{
                tickLabels: { fill: '#94a3b8', fontSize: 10 },
                axis: { stroke: '#e5e7eb' },
                grid: { stroke: '#e5e7eb', strokeDasharray: '4,4' }
              }}
            />
            <Victory.VictoryLine
              data={chartData}
              style={{
                data: { stroke: '#1e3a8a', strokeWidth: 2.5 }
              }}
            />
          </Victory.VictoryChart>
        </AppCard>
      </Animated.View>

      <Animated.View style={[styles.section, fadeUp(activityOpacity)]}>
        <Text variant="titleMedium" style={styles.sectionTitle}>
          Atividades recentes
        </Text>

        {activityData.map(item => (
          <AppCard key={item.id}>
            <Text style={styles.activityText}>{item.text}</Text>
            <Text variant="bodySmall" style={styles.activityTime}>
              {item.minutesAgo} min atrás
            </Text>
          </AppCard>
        ))}
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16
  },
  header: {
    marginBottom: 12
  },
  title: {
    marginBottom: 2
  },
  subtitle: {
    color: '#64748b'
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6
  },
  kpiItem: {
    width: '50%',
    paddingHorizontal: 6,
    marginBottom: 6
  },
  kpiLabel: {
    color: '#64748b',
    marginBottom: 2
  },
  kpiValue: {
    lineHeight: 28
  },
  section: {
    marginTop: 22
  },
  sectionTitle: {
    marginBottom: 6
  },
  activityText: {
    marginBottom: 2
  },
  activityTime: {
    color: '#94a3b8'
  }
});
