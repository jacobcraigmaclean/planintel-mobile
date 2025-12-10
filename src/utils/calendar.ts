import * as Calendar from 'expo-calendar';
import { Platform } from 'react-native';

export interface CalendarEvent {
  title: string;
  startDate: Date;
  endDate: Date;
  location?: string;
  notes?: string;
  alarms?: number[]; // Minutes before event
}

export const calendarService = {
  /**
   * Request calendar permissions
   */
  async requestPermissions(): Promise<boolean> {
    const { status } = await Calendar.requestCalendarPermissionsAsync();
    return status === 'granted';
  },

  /**
   * Get default calendar ID
   */
  async getDefaultCalendarId(): Promise<string | null> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        return null;
      }

      const calendars = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);

      // Try to find default calendar
      let defaultCalendar = calendars.find(
        cal => cal.source.name === 'Default' || cal.isPrimary
      );

      // If no default, use first available
      if (!defaultCalendar && calendars.length > 0) {
        defaultCalendar = calendars[0];
      }

      return defaultCalendar?.id || null;
    } catch (error) {
      console.error('Error getting default calendar:', error);
      return null;
    }
  },

  /**
   * Create a calendar event
   */
  async createEvent(event: CalendarEvent): Promise<string | null> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        console.warn('Calendar permission not granted');
        return null;
      }

      const calendarId = await this.getDefaultCalendarId();
      if (!calendarId) {
        console.warn('No calendar available');
        return null;
      }

      const eventId = await Calendar.createEventAsync(calendarId, {
        title: event.title,
        startDate: event.startDate,
        endDate: event.endDate,
        location: event.location,
        notes: event.notes,
        timeZone: 'UTC',
        alarms: event.alarms?.map(minutes => ({
          relativeOffset: -minutes,
          method: Calendar.AlarmMethod.ALERT,
        })),
      });

      return eventId;
    } catch (error) {
      console.error('Error creating calendar event:', error);
      return null;
    }
  },

  /**
   * Update a calendar event
   */
  async updateEvent(eventId: string, updates: Partial<CalendarEvent>): Promise<boolean> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        return false;
      }

      await Calendar.updateEventAsync(eventId, {
        title: updates.title,
        startDate: updates.startDate,
        endDate: updates.endDate,
        location: updates.location,
        notes: updates.notes,
        alarms: updates.alarms?.map(minutes => ({
          relativeOffset: -minutes,
          method: Calendar.AlarmMethod.ALERT,
        })),
      });

      return true;
    } catch (error) {
      console.error('Error updating calendar event:', error);
      return false;
    }
  },

  /**
   * Delete a calendar event
   */
  async deleteEvent(eventId: string): Promise<boolean> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        return false;
      }

      await Calendar.deleteEventAsync(eventId);
      return true;
    } catch (error) {
      console.error('Error deleting calendar event:', error);
      return false;
    }
  },

  /**
   * Add appointment to calendar
   */
  async addAppointmentToCalendar(
    providerName: string,
    specialty: string,
    appointmentDate: Date,
    duration: number = 60, // Default 60 minutes
    location?: string,
    notes?: string
  ): Promise<string | null> {
    const endDate = new Date(appointmentDate.getTime() + duration * 60 * 1000);

    return await this.createEvent({
      title: `Appointment: ${providerName}`,
      startDate: appointmentDate,
      endDate: endDate,
      location: location || '',
      notes: `${specialty}${notes ? '\n\n' + notes : ''}`,
      alarms: [1440, 60], // 24 hours and 1 hour before
    });
  },

  /**
   * Get events for a date range
   */
  async getEvents(startDate: Date, endDate: Date): Promise<Calendar.Event[]> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        return [];
      }

      const calendars = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);
      const calendarIds = calendars.map(cal => cal.id);

      const events = await Calendar.getEventsAsync(calendarIds, startDate, endDate);
      return events;
    } catch (error) {
      console.error('Error getting calendar events:', error);
      return [];
    }
  },

  /**
   * Check if event exists
   */
  async eventExists(eventId: string): Promise<boolean> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        return false;
      }

      const event = await Calendar.getEventAsync(eventId);
      return !!event;
    } catch (error) {
      return false;
    }
  },
};
