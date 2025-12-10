import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import {
  Text,
  useTheme,
  SegmentedButtons,
  ActivityIndicator,
  Card,
  Chip,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';
import LineChartCard from '../../components/charts/LineChartCard';
import BarChartCard from '../../components/charts/BarChartCard';
import ProgressRingCard from '../../components/charts/ProgressRingCard';

type TimeRange = '7d' | '30d' | '90d';

export default function HealthAnalyticsScreen({ navigation }: MainStackScreenProps<'HealthRecords'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [timeRange, setTimeRange] = useState<TimeRange>('30d');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Data states
  const [vitalsTrend, setVitalsTrend] = useState<any>(null);
  const [medicationAdherence, setMedicationAdherence] = useState<any>(null);
  const [appointmentStats, setAppointmentStats] = useState<any>(null);
  const [healthProgress, setHealthProgress] = useState<any>(null);

  useEffect(() => {
    if (auth.user) {
      fetchAnalytics();
    }
  }, [auth.user, timeRange]);

  const fetchAnalytics = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

      // Calculate date range
      const endDate = new Date();
      const startDate = new Date();
      const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
      startDate.setDate(startDate.getDate() - days);

      // Fetch vitals data
      await fetchVitalsTrend(startDate, endDate);

      // Fetch medication adherence
      await fetchMedicationAdherence(startDate, endDate);

      // Fetch appointment stats
      await fetchAppointmentStats(startDate, endDate);

      // Calculate health progress
      await calculateHealthProgress();
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchVitalsTrend = async (startDate: Date, endDate: Date) => {
    try {
      const { data, error } = await supabase
        .from('vitals')
        .select('*')
        .eq('user_id', auth.user!.id)
        .gte('recorded_at', startDate.toISOString())
        .lte('recorded_at', endDate.toISOString())
        .order('recorded_at', { ascending: true });

      if (error) throw error;

      // Process blood pressure data for chart
      const bpData = data?.filter(v => v.type === 'blood_pressure') || [];

      // Group by date and get average
      const groupedData = bpData.reduce((acc: any, vital) => {
        const date = new Date(vital.recorded_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        if (!acc[date]) {
          acc[date] = { systolic: [], diastolic: [] };
        }
        const [systolic, diastolic] = vital.value.split('/').map(Number);
        acc[date].systolic.push(systolic);
        acc[date].diastolic.push(diastolic);
        return acc;
      }, {});

      const labels = Object.keys(groupedData).slice(-7); // Last 7 data points
      const systolicData = labels.map(date => {
        const values = groupedData[date].systolic;
        return Math.round(values.reduce((a: number, b: number) => a + b, 0) / values.length);
      });

      setVitalsTrend({
        labels: labels.length ? labels : ['No Data'],
        datasets: [{
          data: systolicData.length ? systolicData : [0],
          color: (opacity = 1) => `rgba(239, 68, 68, ${opacity})`,
          strokeWidth: 3,
        }],
      });
    } catch (error) {
      console.error('Error fetching vitals trend:', error);
      setVitalsTrend({
        labels: ['No Data'],
        datasets: [{ data: [0] }],
      });
    }
  };

  const fetchMedicationAdherence = async (startDate: Date, endDate: Date) => {
    try {
      // Get active medications
      const { data: medications, error: medError } = await supabase
        .from('medications')
        .select('id, times_per_day')
        .eq('user_id', auth.user!.id)
        .eq('is_active', true);

      if (medError) throw medError;

      // Get dose logs
      const { data: logs, error: logsError } = await supabase
        .from('medication_dose_logs')
        .select('taken_at')
        .eq('user_id', auth.user!.id)
        .gte('taken_at', startDate.toISOString())
        .lte('taken_at', endDate.toISOString());

      if (logsError) throw logsError;

      // Group by day of week
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const adherenceByDay = new Array(7).fill(0);
      const countByDay = new Array(7).fill(0);

      logs?.forEach(log => {
        const day = new Date(log.taken_at).getDay();
        adherenceByDay[day]++;
        countByDay[day]++;
      });

      const expectedPerDay = medications?.reduce((sum, med) => sum + med.times_per_day, 0) || 1;
      const adherenceData = adherenceByDay.map((count, index) =>
        countByDay[index] > 0 ? Math.round((count / (countByDay[index] * expectedPerDay / 7)) * 100) : 0
      );

      setMedicationAdherence({
        labels: dayNames,
        datasets: [{
          data: adherenceData.every(d => d === 0) ? [0, 0, 0, 0, 0, 0, 0] : adherenceData,
        }],
      });
    } catch (error) {
      console.error('Error fetching medication adherence:', error);
      setMedicationAdherence({
        labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        datasets: [{ data: [0, 0, 0, 0, 0, 0, 0] }],
      });
    }
  };

  const fetchAppointmentStats = async (startDate: Date, endDate: Date) => {
    try {
      const { data, error } = await supabase
        .from('appointments')
        .select('status')
        .eq('user_id', auth.user!.id)
        .gte('appointment_date', startDate.toISOString().split('T')[0])
        .lte('appointment_date', endDate.toISOString().split('T')[0]);

      if (error) throw error;

      const stats = data?.reduce((acc: any, apt) => {
        acc[apt.status] = (acc[apt.status] || 0) + 1;
        return acc;
      }, {});

      setAppointmentStats(stats || {});
    } catch (error) {
      console.error('Error fetching appointment stats:', error);
      setAppointmentStats({});
    }
  };

  const calculateHealthProgress = async () => {
    try {
      // Calculate various health metrics as percentages

      // 1. Medication adherence (last 7 days)
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

      const { data: recentLogs } = await supabase
        .from('medication_dose_logs')
        .select('id')
        .eq('user_id', auth.user!.id)
        .gte('taken_at', sevenDaysAgo.toISOString());

      const { data: activeMeds } = await supabase
        .from('medications')
        .select('times_per_day')
        .eq('user_id', auth.user!.id)
        .eq('is_active', true);

      const expectedDoses = (activeMeds?.reduce((sum, med) => sum + med.times_per_day, 0) || 1) * 7;
      const takenDoses = recentLogs?.length || 0;
      const medicationScore = Math.min((takenDoses / expectedDoses), 1);

      // 2. Appointment completion
      const { data: appointments } = await supabase
        .from('appointments')
        .select('status')
        .eq('user_id', auth.user!.id)
        .gte('appointment_date', sevenDaysAgo.toISOString().split('T')[0]);

      const completedApts = appointments?.filter(a => a.status === 'completed').length || 0;
      const totalApts = appointments?.length || 1;
      const appointmentScore = completedApts / totalApts;

      // 3. Vitals tracking (has vitals in last 7 days)
      const { data: recentVitals } = await supabase
        .from('vitals')
        .select('id')
        .eq('user_id', auth.user!.id)
        .gte('recorded_at', sevenDaysAgo.toISOString());

      const vitalsScore = (recentVitals?.length || 0) > 0 ? 1 : 0;

      setHealthProgress({
        labels: ['Medications', 'Appointments', 'Vitals'],
        data: [medicationScore, appointmentScore, vitalsScore],
      });
    } catch (error) {
      console.error('Error calculating health progress:', error);
      setHealthProgress({
        labels: ['Medications', 'Appointments', 'Vitals'],
        data: [0, 0, 0],
      });
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchAnalytics();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading analytics...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
      >
        {/* Time Range Selector */}
        <View style={styles.timeRangeContainer}>
          <SegmentedButtons
            value={timeRange}
            onValueChange={(value) => setTimeRange(value as TimeRange)}
            buttons={[
              { value: '7d', label: '7 Days' },
              { value: '30d', label: '30 Days' },
              { value: '90d', label: '90 Days' },
            ]}
          />
        </View>

        {/* Health Progress Overview */}
        {healthProgress && (
          <ProgressRingCard
            title="Overall Health Progress"
            data={healthProgress}
            height={200}
          />
        )}

        {/* Blood Pressure Trend */}
        {vitalsTrend && (
          <LineChartCard
            title="Blood Pressure Trend (Systolic)"
            data={vitalsTrend}
            yAxisSuffix=" mmHg"
          />
        )}

        {/* Medication Adherence */}
        {medicationAdherence && (
          <BarChartCard
            title="Medication Adherence by Day"
            data={medicationAdherence}
            yAxisSuffix="%"
          />
        )}

        {/* Appointment Stats */}
        {appointmentStats && Object.keys(appointmentStats).length > 0 && (
          <Card style={styles.statsCard}>
            <Card.Content>
              <Text variant="titleMedium" style={[styles.cardTitle, { color: theme.colors.onSurface }]}>
                Appointment Statistics
              </Text>
              <View style={styles.statsContainer}>
                {Object.entries(appointmentStats).map(([status, count]: [string, any]) => (
                  <View key={status} style={styles.statItem}>
                    <Chip
                      style={{
                        backgroundColor: status === 'completed' ? '#10B98120' :
                                        status === 'upcoming' ? '#3B82F620' : '#EF444420',
                      }}
                      textStyle={{
                        color: status === 'completed' ? '#10B981' :
                               status === 'upcoming' ? '#3B82F6' : '#EF4444',
                        fontWeight: '600',
                      }}
                    >
                      {count}
                    </Chip>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8 }}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </Text>
                  </View>
                ))}
              </View>
            </Card.Content>
          </Card>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    padding: 16,
  },
  timeRangeContainer: {
    marginBottom: 16,
  },
  statsCard: {
    marginBottom: 16,
  },
  cardTitle: {
    fontWeight: '600',
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: 16,
  },
  statItem: {
    alignItems: 'center',
    minWidth: 100,
  },
});
