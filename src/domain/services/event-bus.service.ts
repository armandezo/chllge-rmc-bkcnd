export interface EventBus {
  publishAppointmentCreated(ev: {
    insuredId: string;
    scheduleId: string | number;
    countryISO: string;
    createdAt: string;
    email?: string;
  }): Promise<void>;
}
