/**
 * Meeting entity.
 */
export interface Meeting {
  readonly id: string;
  readonly dailyPlanningId: string;
  readonly title: string;
  readonly time: string | null;
  readonly durationMinutes: number | null;
  readonly done: boolean;
  readonly order: number;
  readonly createdAt: Date;
}

/**
 * Input for creating a new meeting.
 */
export interface CreateMeetingInput {
  readonly dailyPlanningId: string;
  readonly title: string;
  readonly time?: string;
  readonly durationMinutes?: number;
  readonly order?: number;
}

/**
 * Input for updating a meeting.
 */
export interface UpdateMeetingInput {
  readonly title?: string;
  readonly time?: string | null;
  readonly durationMinutes?: number | null;
  readonly done?: boolean;
  readonly order?: number;
}
