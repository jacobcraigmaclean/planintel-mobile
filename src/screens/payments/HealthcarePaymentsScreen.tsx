import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import {
  Text,
  Card,
  useTheme,
  ActivityIndicator,
  Button,
  Divider,
  SegmentedButtons,
  Chip,
  List,
  ProgressBar,
} from 'react-native-paper';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MainStackScreenProps } from '../../navigation/types';

interface Expense {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  status: 'paid' | 'pending' | 'declined';
}

interface FSAAccount {
  id: string;
  plan_year: string;
  total_contribution: number;
  current_balance: number;
  expenses_submitted: number;
  expenses_reimbursed: number;
}

interface HSAAccount {
  id: string;
  account_number: string;
  bank_name: string;
  current_balance: number;
  ytd_contributions: number;
  ytd_distributions: number;
  is_connected: boolean;
}

export default function HealthcarePaymentsScreen({
  navigation,
}: MainStackScreenProps<'HealthcarePayments'>) {
  const theme = useTheme();
  const auth = useAuth({
    supabase,
    redirectUrl: 'planintel://',
    storage: AsyncStorage,
  });

  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState('expenses');
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [fsaAccount, setFsaAccount] = useState<FSAAccount | null>(null);
  const [hsaAccount, setHsaAccount] = useState<HSAAccount | null>(null);

  useEffect(() => {
    if (auth.user) {
      fetchData();
    }
  }, [auth.user, selectedTab]);

  const fetchData = async () => {
    if (!auth.user?.id) return;

    try {
      setLoading(true);

      if (selectedTab === 'expenses') {
        const { data: expensesData } = await supabase
          .from('healthcare_expenses')
          .select('*')
          .eq('user_id', auth.user.id)
          .order('date', { ascending: false });

        if (expensesData) {
          setExpenses(expensesData);
        }
      } else if (selectedTab === 'fsa') {
        const { data: fsaData } = await supabase
          .from('fsa_accounts')
          .select('*')
          .eq('user_id', auth.user.id)
          .eq('is_active', true)
          .single();

        if (fsaData) {
          setFsaAccount(fsaData);
        }
      } else if (selectedTab === 'hsa') {
        const { data: hsaData } = await supabase
          .from('hsa_accounts')
          .select('*')
          .eq('user_id', auth.user.id)
          .eq('is_active', true)
          .single();

        if (hsaData) {
          setHsaAccount(hsaData);
        }
      }
    } catch (error) {
      console.error('Error fetching payment data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return '#10B981';
      case 'pending':
        return '#F59E0B';
      case 'declined':
        return '#EF4444';
      default:
        return theme.colors.onSurfaceVariant;
    }
  };

  const renderExpensesTab = () => {
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const paidExpenses = expenses
      .filter((e) => e.status === 'paid')
      .reduce((sum, exp) => sum + exp.amount, 0);
    const pendingExpenses = expenses
      .filter((e) => e.status === 'pending')
      .reduce((sum, exp) => sum + exp.amount, 0);

    return (
      <View>
        <View style={styles.summaryContainer}>
          <Card style={[styles.summaryCard, { backgroundColor: theme.colors.primaryContainer }]}>
            <Card.Content>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Total Expenses
              </Text>
              <Text variant="headlineMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                ${totalExpenses.toLocaleString()}
              </Text>
            </Card.Content>
          </Card>

          <Card style={[styles.summaryCard, { backgroundColor: '#10B98120' }]}>
            <Card.Content>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Paid
              </Text>
              <Text variant="headlineMedium" style={{ color: '#10B981', fontWeight: 'bold' }}>
                ${paidExpenses.toLocaleString()}
              </Text>
            </Card.Content>
          </Card>

          <Card style={[styles.summaryCard, { backgroundColor: '#F59E0B20' }]}>
            <Card.Content>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Pending
              </Text>
              <Text variant="headlineMedium" style={{ color: '#F59E0B', fontWeight: 'bold' }}>
                ${pendingExpenses.toLocaleString()}
              </Text>
            </Card.Content>
          </Card>
        </View>

        {expenses.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Card.Content style={{ alignItems: 'center', paddingVertical: 32 }}>
              <Text variant="titleMedium" style={{ marginBottom: 8 }}>
                No Expenses Found
              </Text>
              <Text
                variant="bodyMedium"
                style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center' }}
              >
                Your healthcare expenses will appear here
              </Text>
            </Card.Content>
          </Card>
        ) : (
          <View style={styles.expensesList}>
            {expenses.map((expense) => (
              <Card key={expense.id} style={styles.expenseCard}>
                <Card.Content>
                  <View style={styles.expenseHeader}>
                    <View style={{ flex: 1 }}>
                      <Text variant="titleMedium" style={{ fontWeight: '600' }}>
                        {expense.description}
                      </Text>
                      <Text
                        variant="bodySmall"
                        style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}
                      >
                        {new Date(expense.date).toLocaleDateString()} • {expense.category}
                      </Text>
                    </View>
                    <Chip
                      mode="flat"
                      style={{ backgroundColor: `${getStatusColor(expense.status)}20` }}
                      textStyle={{ color: getStatusColor(expense.status), fontSize: 12 }}
                    >
                      {expense.status.charAt(0).toUpperCase() + expense.status.slice(1)}
                    </Chip>
                  </View>
                  <Text variant="headlineSmall" style={{ color: theme.colors.primary, marginTop: 12, fontWeight: 'bold' }}>
                    ${expense.amount.toLocaleString()}
                  </Text>
                </Card.Content>
              </Card>
            ))}
          </View>
        )}
      </View>
    );
  };

  const renderFSATab = () => {
    if (!fsaAccount) {
      return (
        <Card style={styles.emptyCard}>
          <Card.Content style={{ alignItems: 'center', paddingVertical: 32 }}>
            <Text variant="titleMedium" style={{ marginBottom: 8 }}>
              No FSA Account
            </Text>
            <Text
              variant="bodyMedium"
              style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginBottom: 16 }}
            >
              You don't have a Flexible Spending Account (FSA) set up
            </Text>
            <Button mode="contained">Add FSA Account</Button>
          </Card.Content>
        </Card>
      );
    }

    const remainingBalance = fsaAccount.current_balance;
    const usedAmount = fsaAccount.total_contribution - fsaAccount.current_balance;
    const usagePercentage = (usedAmount / fsaAccount.total_contribution) * 100;

    return (
      <View>
        <Card style={styles.accountCard}>
          <Card.Content>
            <Text variant="titleLarge" style={{ fontWeight: '600', marginBottom: 16 }}>
              FSA Account Overview
            </Text>

            <View style={styles.balanceSection}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                Current Balance
              </Text>
              <Text variant="displaySmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                ${remainingBalance.toLocaleString()}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                of ${fsaAccount.total_contribution.toLocaleString()} contributed
              </Text>
            </View>

            <Divider style={{ marginVertical: 16 }} />

            <View style={styles.progressSection}>
              <View style={styles.progressHeader}>
                <Text variant="bodyMedium" style={{ fontWeight: '600' }}>
                  FSA Usage
                </Text>
                <Text variant="bodyMedium" style={{ fontWeight: '600' }}>
                  {usagePercentage.toFixed(0)}%
                </Text>
              </View>
              <ProgressBar
                progress={usagePercentage / 100}
                color={theme.colors.primary}
                style={{ marginTop: 8, height: 8, borderRadius: 4 }}
              />
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                ${usedAmount.toLocaleString()} used • ${remainingBalance.toLocaleString()} remaining
              </Text>
            </View>

            <Divider style={{ marginVertical: 16 }} />

            <View style={styles.statsRow}>
              <View style={{ flex: 1 }}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Expenses Submitted
                </Text>
                <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                  ${fsaAccount.expenses_submitted.toLocaleString()}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Reimbursed
                </Text>
                <Text variant="titleLarge" style={{ color: '#10B981', fontWeight: '600' }}>
                  ${fsaAccount.expenses_reimbursed.toLocaleString()}
                </Text>
              </View>
            </View>

            <Button mode="outlined" style={{ marginTop: 16 }}>
              Submit Expense
            </Button>
          </Card.Content>
        </Card>

        <Card style={styles.infoCard}>
          <Card.Content>
            <Text variant="titleMedium" style={{ fontWeight: '600', marginBottom: 8 }}>
              Plan Year: {fsaAccount.plan_year}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Remember: FSA funds are "use it or lose it" - use your balance before the plan year ends.
            </Text>
          </Card.Content>
        </Card>
      </View>
    );
  };

  const renderHSATab = () => {
    if (!hsaAccount) {
      return (
        <Card style={styles.emptyCard}>
          <Card.Content style={{ alignItems: 'center', paddingVertical: 32 }}>
            <Text variant="titleMedium" style={{ marginBottom: 8 }}>
              No HSA Account
            </Text>
            <Text
              variant="bodyMedium"
              style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginBottom: 16 }}
            >
              You don't have a Health Savings Account (HSA) connected
            </Text>
            <Button mode="contained">Connect HSA with Plaid</Button>
          </Card.Content>
        </Card>
      );
    }

    return (
      <View>
        <Card style={styles.accountCard}>
          <Card.Content>
            <View style={styles.cardHeader}>
              <View style={{ flex: 1 }}>
                <Text variant="titleLarge" style={{ fontWeight: '600' }}>
                  {hsaAccount.bank_name}
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                  Account ****{hsaAccount.account_number.slice(-4)}
                </Text>
              </View>
              {hsaAccount.is_connected ? (
                <Chip mode="flat" style={{ backgroundColor: '#10B98120' }} textStyle={{ color: '#10B981' }}>
                  Connected
                </Chip>
              ) : (
                <Chip mode="flat" style={{ backgroundColor: '#EF444420' }} textStyle={{ color: '#EF4444' }}>
                  Disconnected
                </Chip>
              )}
            </View>

            <View style={styles.balanceSection}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                Current Balance
              </Text>
              <Text variant="displaySmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                ${hsaAccount.current_balance.toLocaleString()}
              </Text>
            </View>

            <Divider style={{ marginVertical: 16 }} />

            <View style={styles.statsRow}>
              <View style={{ flex: 1 }}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  YTD Contributions
                </Text>
                <Text variant="titleLarge" style={{ color: '#10B981', fontWeight: '600' }}>
                  ${hsaAccount.ytd_contributions.toLocaleString()}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  YTD Distributions
                </Text>
                <Text variant="titleLarge" style={{ color: '#F59E0B', fontWeight: '600' }}>
                  ${hsaAccount.ytd_distributions.toLocaleString()}
                </Text>
              </View>
            </View>

            <View style={styles.buttonRow}>
              <Button mode="outlined" style={{ flex: 1 }}>
                View Transactions
              </Button>
              <Button mode="outlined" style={{ flex: 1 }}>
                Refresh Balance
              </Button>
            </View>
          </Card.Content>
        </Card>

        <Card style={styles.infoCard}>
          <Card.Content>
            <List.Item
              title="HSA Benefits"
              description="Tax-free contributions, growth, and withdrawals for qualified medical expenses"
              left={() => <List.Icon icon="information" color={theme.colors.primary} />}
            />
            <Divider />
            <List.Item
              title="Investment Options"
              description="Consider investing HSA funds for long-term growth"
              left={() => <List.Icon icon="chart-line" color={theme.colors.primary} />}
            />
          </Card.Content>
        </Card>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground, marginTop: 16 }}>
          Loading payment data...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.tabContainer}>
        <SegmentedButtons
          value={selectedTab}
          onValueChange={setSelectedTab}
          buttons={[
            { value: 'expenses', label: 'Expenses' },
            { value: 'fsa', label: 'FSA' },
            { value: 'hsa', label: 'HSA' },
          ]}
        />
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {selectedTab === 'expenses' && renderExpensesTab()}
          {selectedTab === 'fsa' && renderFSATab()}
          {selectedTab === 'hsa' && renderHSATab()}
        </View>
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
  tabContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingTop: 8,
  },
  summaryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    minWidth: '30%',
  },
  expensesList: {
    gap: 12,
  },
  expenseCard: {
    marginBottom: 0,
  },
  expenseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  accountCard: {
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  balanceSection: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  progressSection: {
    marginBottom: 0,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  infoCard: {
    marginBottom: 16,
  },
  emptyCard: {
    marginTop: 24,
  },
});
