import { prisma } from '@/lib/prisma';
import type { Meeting, CreateMeetingInput, UpdateMeetingInput } from '@/types';

/**
 * Finds all meetings for a given planning ID.
 * @param planningId - The daily planning ID
 * @returns Array of meetings ordered by order field
 */
export async function findByPlanningId(planningId: string): Promise<Meeting[]> {
  const meetings = await prisma.meeting.findMany({
    where: { dailyPlanningId: planningId },
    orderBy: { order: 'asc' },
  });

  return meetings;
}

/**
 * Finds a meeting by its ID.
 * @param id - The meeting ID
 * @returns The meeting if found, null otherwise
 */
export async function findById(id: string): Promise<Meeting | null> {
  const meeting = await prisma.meeting.findUnique({
    where: { id },
  });

  return meeting;
}

/**
 * Creates a new meeting.
 * @param data - The meeting creation input
 * @returns The created meeting
 */
export async function create(data: CreateMeetingInput): Promise<Meeting> {
  const maxOrder = await getMaxOrder(data.dailyPlanningId);

  const meeting = await prisma.meeting.create({
    data: {
      dailyPlanningId: data.dailyPlanningId,
      title: data.title,
      time: data.time,
      durationMinutes: data.durationMinutes,
      order: data.order ?? maxOrder + 1,
    },
  });

  return meeting;
}

/**
 * Updates an existing meeting.
 * @param id - The meeting ID to update
 * @param data - The update input
 * @returns The updated meeting
 */
export async function update(id: string, data: UpdateMeetingInput): Promise<Meeting> {
  const meeting = await prisma.meeting.update({
    where: { id },
    data: {
      ...(data.title !== undefined && { title: data.title }),
      ...(data.time !== undefined && { time: data.time }),
      ...(data.durationMinutes !== undefined && { durationMinutes: data.durationMinutes }),
      ...(data.done !== undefined && { done: data.done }),
      ...(data.order !== undefined && { order: data.order }),
    },
  });

  return meeting;
}

/**
 * Toggles the done status of a meeting.
 * @param id - The meeting ID
 * @returns The updated meeting with toggled done status
 */
export async function toggleDone(id: string): Promise<Meeting> {
  const existing = await prisma.meeting.findUnique({ where: { id } });

  if (!existing) {
    throw new Error(`Meeting not found: ${id}`);
  }

  const meeting = await prisma.meeting.update({
    where: { id },
    data: { done: !existing.done },
  });

  return meeting;
}

/**
 * Deletes a meeting by ID.
 * @param id - The meeting ID to delete
 * @returns The deleted meeting
 */
export async function deleteById(id: string): Promise<Meeting> {
  const meeting = await prisma.meeting.delete({
    where: { id },
  });

  return meeting;
}

/**
 * Gets the maximum order value for meetings in a planning.
 * @param planningId - The daily planning ID
 * @returns The maximum order value, or -1 if no meetings exist
 */
async function getMaxOrder(planningId: string): Promise<number> {
  const result = await prisma.meeting.aggregate({
    where: { dailyPlanningId: planningId },
    _max: { order: true },
  });

  return result._max.order ?? -1;
}
