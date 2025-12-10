import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTIFICATION_STORAGE_KEY = '@planintel_notifications:';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export interface ScheduledNotification {
  id: string;
  type: 'medication' | 'appointment';
  title: string;
  body: string;
  data: any;
  trigger: Date;
}

export const notificationService = {
  /**
   * Request notification permissions
   */
  async requestPermissions(): Promise<boolean> {
    if (!Device.isDevice) {
      console.warn('Notifications only work on physical devices');
      return false;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.warn('Failed to get push notification permissions');
      return false;
    }

    // Configure notification channel for Android
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'Default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#3B82F6',
      });

      await Notifications.setNotificationChannelAsync('medications', {
        name: 'Medication Reminders',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#10B981',
      });

      await Notifications.setNotificationChannelAsync('appointments', {
        name: 'Appointment Reminders',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#F59E0B',
      });
    }

    return true;
  },

  /**
   * Get Expo push token for remote notifications
   */
  async getExpoPushToken(): Promise<string | null> {
    if (!Device.isDevice) {
      return null;
    }

    try {
      const token = await Notifications.getExpoPushTokenAsync({
        projectId: 'your-project-id', // Replace with your Expo project ID
      });
      return token.data;
    } catch (error) {
      console.error('Error getting push token:', error);
      return null;
    }
  },

  /**
   * Schedule a medication reminder
   */
  async scheduleMedicationReminder(
    medicationId: string,
    medicationName: string,
    dosage: string,
    time: Date
  ): Promise<string | null> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        return null;
      }

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: '💊 Time to take your medication',
          body: `${medicationName} - ${dosage}`,
          data: {
            type: 'medication',
            medicationId,
            medicationName,
            dosage,
          },
          sound: true,
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger: {
          date: time,
          channelId: 'medications',
        },
      });

      // Store notification ID for later reference
      await this.storeNotificationId(medicationId, 'medication', notificationId);

      return notificationId;
    } catch (error) {
      console.error('Error scheduling medication reminder:', error);
      return null;
    }
  },

  /**
   * Schedule daily medication reminders
   */
  async scheduleDailyMedicationReminder(
    medicationId: string,
    medicationName: string,
    dosage: string,
    timeSlots: string[] // ['08:00', '14:00', '20:00']
  ): Promise<string[]> {
    const notificationIds: string[] = [];

    for (const timeSlot of timeSlots) {
      try {
        const [hours, minutes] = timeSlot.split(':').map(Number);

        const notificationId = await Notifications.scheduleNotificationAsync({
          content: {
            title: '💊 Time to take your medication',
            body: `${medicationName} - ${dosage}`,
            data: {
              type: 'medication',
              medicationId,
              medicationName,
              dosage,
              timeSlot,
            },
            sound: true,
            priority: Notifications.AndroidNotificationPriority.HIGH,
          },
          trigger: {
            hour: hours,
            minute: minutes,
            repeats: true,
            channelId: 'medications',
          },
        });

        notificationIds.push(notificationId);
        await this.storeNotificationId(`${medicationId}_${timeSlot}`, 'medication', notificationId);
      } catch (error) {
        console.error(`Error scheduling reminder for ${timeSlot}:`, error);
      }
    }

    return notificationIds;
  },

  /**
   * Schedule appointment reminder
   */
  async scheduleAppointmentReminder(
    appointmentId: string,
    providerName: string,
    appointmentDate: Date,
    reminderMinutesBefore: number = 60 // Default: 1 hour before
  ): Promise<string | null> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        return null;
      }

      const reminderTime = new Date(appointmentDate.getTime() - reminderMinutesBefore * 60 * 1000);

      // Don't schedule if reminder time is in the past
      if (reminderTime <= new Date()) {
        return null;
      }

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: '📅 Upcoming Appointment',
          body: `Appointment with ${providerName} in ${reminderMinutesBefore} minutes`,
          data: {
            type: 'appointment',
            appointmentId,
            providerName,
          },
          sound: true,
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger: {
          date: reminderTime,
          channelId: 'appointments',
        },
      });

      await this.storeNotificationId(appointmentId, 'appointment', notificationId);

      return notificationId;
    } catch (error) {
      console.error('Error scheduling appointment reminder:', error);
      return null;
    }
  },

  /**
   * Schedule multiple appointment reminders (e.g., 24 hours, 1 hour before)
   */
  async scheduleAppointmentReminders(
    appointmentId: string,
    providerName: string,
    appointmentDate: Date,
    reminderIntervals: number[] = [1440, 60] // Default: 24 hours and 1 hour before
  ): Promise<string[]> {
    const notificationIds: string[] = [];

    for (const minutes of reminderIntervals) {
      const id = await this.scheduleAppointmentReminder(
        `${appointmentId}_${minutes}`,
        providerName,
        appointmentDate,
        minutes
      );
      if (id) {
        notificationIds.push(id);
      }
    }

    return notificationIds;
  },

  /**
   * Cancel a scheduled notification
   */
  async cancelNotification(notificationId: string): Promise<void> {
    try {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
    } catch (error) {
      console.error('Error canceling notification:', error);
    }
  },

  /**
   * Cancel all notifications for a specific item
   */
  async cancelNotificationsForItem(itemId: string): Promise<void> {
    try {
      const storedIds = await this.getStoredNotificationIds(itemId);
      for (const id of storedIds) {
        await this.cancelNotification(id);
      }
      await this.removeStoredNotificationIds(itemId);
    } catch (error) {
      console.error('Error canceling notifications for item:', error);
    }
  },

  /**
   * Cancel all scheduled notifications
   */
  async cancelAllNotifications(): Promise<void> {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
      // Clear all stored notification IDs
      const keys = await AsyncStorage.getAllKeys();
      const notificationKeys = keys.filter(key => key.startsWith(NOTIFICATION_STORAGE_KEY));
      await AsyncStorage.multiRemove(notificationKeys);
    } catch (error) {
      console.error('Error canceling all notifications:', error);
    }
  },

  /**
   * Get all scheduled notifications
   */
  async getAllScheduledNotifications(): Promise<Notifications.NotificationRequest[]> {
    try {
      return await Notifications.getAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Error getting scheduled notifications:', error);
      return [];
    }
  },

  /**
   * Store notification ID for later reference
   */
  async storeNotificationId(itemId: string, type: string, notificationId: string): Promise<void> {
    try {
      const key = `${NOTIFICATION_STORAGE_KEY}${itemId}`;
      const existingIds = await this.getStoredNotificationIds(itemId);
      existingIds.push(notificationId);
      await AsyncStorage.setItem(key, JSON.stringify(existingIds));
    } catch (error) {
      console.error('Error storing notification ID:', error);
    }
  },

  /**
   * Get stored notification IDs
   */
  async getStoredNotificationIds(itemId: string): Promise<string[]> {
    try {
      const key = `${NOTIFICATION_STORAGE_KEY}${itemId}`;
      const stored = await AsyncStorage.getItem(key);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error getting stored notification IDs:', error);
      return [];
    }
  },

  /**
   * Remove stored notification IDs
   */
  async removeStoredNotificationIds(itemId: string): Promise<void> {
    try {
      const key = `${NOTIFICATION_STORAGE_KEY}${itemId}`;
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing stored notification IDs:', error);
    }
  },

  /**
   * Add notification response listener
   */
  addNotificationResponseListener(
    callback: (response: Notifications.NotificationResponse) => void
  ): Notifications.Subscription {
    return Notifications.addNotificationResponseReceivedListener(callback);
  },

  /**
   * Add notification received listener (for foreground notifications)
   */
  addNotificationReceivedListener(
    callback: (notification: Notifications.Notification) => void
  ): Notifications.Subscription {
    return Notifications.addNotificationReceivedListener(callback);
  },
};
