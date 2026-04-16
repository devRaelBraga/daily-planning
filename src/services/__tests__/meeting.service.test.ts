import { meetingRepository, planningRepository } from '@/repositories';
import * as meetingService from '../meeting.service';
import type { Meeting, DailyPlanningWithRelations } from '@/types';

jest.mock('@/repositories', () => ({
  meetingRepository: {
    findById: jest.fn(),
    findByPlanningId: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    toggleDone: jest.fn(),
    deleteById: jest.fn(),
  },
  planningRepository: {
    findById: jest.fn(),
  },
}));

const mockMeetingRepository = meetingRepository as jest.Mocked<typeof meetingRepository>;
const mockPlanningRepository = planningRepository as jest.Mocked<typeof planningRepository>;

describe('meetingService', () => {
  const mockMeeting: Meeting = {
    id: 'meeting-1',
    dailyPlanningId: 'planning-1',
    title: 'Test Meeting',
    time: '10:00',
    done: false,
    order: 0,
    createdAt: new Date(),
  };

  const mockPlanning: DailyPlanningWithRelations = {
    id: 'planning-1',
    date: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
    tasks: [],
    meetings: [],
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createMeeting', () => {
    it('should create meeting when planning exists', async () => {
      mockPlanningRepository.findById.mockResolvedValue(mockPlanning);
      mockMeetingRepository.create.mockResolvedValue(mockMeeting);

      const result = await meetingService.createMeeting({
        dailyPlanningId: 'planning-1',
        title: 'New Meeting',
        time: '14:00',
      });

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockMeeting);
    });

    it('should return error when planning not found', async () => {
      mockPlanningRepository.findById.mockResolvedValue(null);

      const result = await meetingService.createMeeting({
        dailyPlanningId: 'nonexistent',
        title: 'Meeting',
      });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Planning not found');
    });

    it('should return error when title is empty', async () => {
      mockPlanningRepository.findById.mockResolvedValue(mockPlanning);

      const result = await meetingService.createMeeting({
        dailyPlanningId: 'planning-1',
        title: '   ',
      });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Meeting title is required');
    });
  });

  describe('updateMeeting', () => {
    it('should update existing meeting', async () => {
      const updatedMeeting = { ...mockMeeting, title: 'Updated Meeting' };
      mockMeetingRepository.findById.mockResolvedValue(mockMeeting);
      mockMeetingRepository.update.mockResolvedValue(updatedMeeting);

      const result = await meetingService.updateMeeting('meeting-1', {
        title: 'Updated Meeting',
      });

      expect(result.success).toBe(true);
      expect(result.data?.title).toBe('Updated Meeting');
    });

    it('should return error when meeting not found', async () => {
      mockMeetingRepository.findById.mockResolvedValue(null);

      const result = await meetingService.updateMeeting('nonexistent', { title: 'Updated' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Meeting not found');
    });

    it('should return error when title is empty', async () => {
      mockMeetingRepository.findById.mockResolvedValue(mockMeeting);

      const result = await meetingService.updateMeeting('meeting-1', { title: '   ' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Meeting title cannot be empty');
    });
  });

  describe('toggleMeetingDone', () => {
    it('should toggle meeting done status', async () => {
      const toggledMeeting = { ...mockMeeting, done: true };
      mockMeetingRepository.findById.mockResolvedValue(mockMeeting);
      mockMeetingRepository.toggleDone.mockResolvedValue(toggledMeeting);

      const result = await meetingService.toggleMeetingDone('meeting-1');

      expect(result.success).toBe(true);
      expect(result.data?.done).toBe(true);
    });

    it('should return error when meeting not found', async () => {
      mockMeetingRepository.findById.mockResolvedValue(null);

      const result = await meetingService.toggleMeetingDone('nonexistent');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Meeting not found');
    });
  });

  describe('deleteMeeting', () => {
    it('should delete existing meeting', async () => {
      mockMeetingRepository.findById.mockResolvedValue(mockMeeting);
      mockMeetingRepository.deleteById.mockResolvedValue(mockMeeting);

      const result = await meetingService.deleteMeeting('meeting-1');

      expect(result.success).toBe(true);
      expect(mockMeetingRepository.deleteById).toHaveBeenCalledWith('meeting-1');
    });

    it('should return error when meeting not found', async () => {
      mockMeetingRepository.findById.mockResolvedValue(null);

      const result = await meetingService.deleteMeeting('nonexistent');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Meeting not found');
    });
  });

  describe('getMeetingsByPlanningId', () => {
    it('should return meetings for planning', async () => {
      const meetings = [mockMeeting];
      mockMeetingRepository.findByPlanningId.mockResolvedValue(meetings);

      const result = await meetingService.getMeetingsByPlanningId('planning-1');

      expect(result).toEqual(meetings);
    });
  });
});
