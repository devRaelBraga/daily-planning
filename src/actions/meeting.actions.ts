'use server';

import { revalidatePath } from 'next/cache';
import { meetingService } from '@/services';
import type { Meeting, ServiceResult } from '@/types';

/**
 * Server action to create a new meeting.
 * @param planningId - The planning ID
 * @param title - Meeting title
 * @param time - Optional meeting time
 * @param durationMinutes - Optional meeting duration in minutes
 * @returns ServiceResult with the created meeting or an error
 */
export async function createMeetingAction(
  planningId: string,
  title: string,
  time?: string,
  durationMinutes?: number
): Promise<ServiceResult<Meeting>> {
  const result = await meetingService.createMeeting({
    dailyPlanningId: planningId,
    title,
    time,
    durationMinutes,
  });

  if (result.success) {
    revalidatePath('/');
  }

  return result;
}

/**
 * Server action to update a meeting.
 * @param meetingId - The meeting ID to update
 * @param data - Update data
 * @returns ServiceResult with the updated meeting or an error
 */
export async function updateMeetingAction(
  meetingId: string,
  data: {
    title?: string;
    time?: string | null;
    durationMinutes?: number | null;
    done?: boolean;
  }
): Promise<ServiceResult<Meeting>> {
  const result = await meetingService.updateMeeting(meetingId, data);

  if (result.success) {
    revalidatePath('/');
  }

  return result;
}

/**
 * Server action to toggle meeting done status.
 * @param meetingId - The meeting ID
 * @returns ServiceResult with the updated meeting or an error
 */
export async function toggleMeetingDoneAction(meetingId: string): Promise<ServiceResult<Meeting>> {
  const result = await meetingService.toggleMeetingDone(meetingId);

  if (result.success) {
    revalidatePath('/');
  }

  return result;
}

/**
 * Server action to delete a meeting.
 * @param meetingId - The meeting ID to delete
 * @returns ServiceResult indicating success or failure
 */
export async function deleteMeetingAction(meetingId: string): Promise<ServiceResult<void>> {
  const result = await meetingService.deleteMeeting(meetingId);

  if (result.success) {
    revalidatePath('/');
  }

  return result;
}
