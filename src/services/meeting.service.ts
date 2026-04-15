import { meetingRepository, planningRepository } from '@/repositories';
import type { Meeting, CreateMeetingInput, UpdateMeetingInput, ServiceResult } from '@/types';

/**
 * Creates a new meeting.
 * @param data - The meeting creation input
 * @returns ServiceResult containing the created meeting or an error
 */
export async function createMeeting(data: CreateMeetingInput): Promise<ServiceResult<Meeting>> {
  const planning = await planningRepository.findById(data.dailyPlanningId);

  if (!planning) {
    return {
      success: false,
      error: 'Planning not found',
    };
  }

  if (!data.title.trim()) {
    return {
      success: false,
      error: 'Meeting title is required',
    };
  }

  const meeting = await meetingRepository.create(data);

  return {
    success: true,
    data: meeting,
  };
}

/**
 * Updates an existing meeting.
 * @param meetingId - The meeting ID to update
 * @param data - The update input
 * @returns ServiceResult containing the updated meeting or an error
 */
export async function updateMeeting(
  meetingId: string,
  data: UpdateMeetingInput
): Promise<ServiceResult<Meeting>> {
  const existingMeeting = await meetingRepository.findById(meetingId);

  if (!existingMeeting) {
    return {
      success: false,
      error: 'Meeting not found',
    };
  }

  if (data.title !== undefined && !data.title.trim()) {
    return {
      success: false,
      error: 'Meeting title cannot be empty',
    };
  }

  const meeting = await meetingRepository.update(meetingId, data);

  return {
    success: true,
    data: meeting,
  };
}

/**
 * Toggles the done status of a meeting.
 * @param meetingId - The meeting ID
 * @returns ServiceResult containing the updated meeting or an error
 */
export async function toggleMeetingDone(meetingId: string): Promise<ServiceResult<Meeting>> {
  const existingMeeting = await meetingRepository.findById(meetingId);

  if (!existingMeeting) {
    return {
      success: false,
      error: 'Meeting not found',
    };
  }

  const meeting = await meetingRepository.toggleDone(meetingId);

  return {
    success: true,
    data: meeting,
  };
}

/**
 * Deletes a meeting.
 * @param meetingId - The meeting ID to delete
 * @returns ServiceResult indicating success or failure
 */
export async function deleteMeeting(meetingId: string): Promise<ServiceResult<void>> {
  const existingMeeting = await meetingRepository.findById(meetingId);

  if (!existingMeeting) {
    return {
      success: false,
      error: 'Meeting not found',
    };
  }

  await meetingRepository.deleteById(meetingId);

  return {
    success: true,
  };
}

/**
 * Gets all meetings for a planning.
 * @param planningId - The planning ID
 * @returns Array of meetings ordered by order field
 */
export async function getMeetingsByPlanningId(planningId: string): Promise<Meeting[]> {
  const meetings = await meetingRepository.findByPlanningId(planningId);
  return meetings;
}
