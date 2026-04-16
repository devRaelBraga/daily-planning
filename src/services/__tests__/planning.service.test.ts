import { planningRepository } from '@/repositories';
import * as planningService from '../planning.service';
import type { DailyPlanningWithRelations } from '@/types';

jest.mock('@/repositories', () => ({
  planningRepository: {
    findByDate: jest.fn(),
    findById: jest.fn(),
    findAll: jest.fn(),
    create: jest.fn(),
    deleteById: jest.fn(),
  },
}));

const mockPlanningRepository = planningRepository as jest.Mocked<typeof planningRepository>;

describe('planningService', () => {
  const mockPlanning: DailyPlanningWithRelations = {
    id: 'planning-1',
    date: new Date('2026-04-15'),
    createdAt: new Date(),
    updatedAt: new Date(),
    tasks: [],
    meetings: [],
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getTodayPlanning', () => {
    it('should return planning for today', async () => {
      mockPlanningRepository.findByDate.mockResolvedValue(mockPlanning);

      const result = await planningService.getTodayPlanning();

      expect(result).toEqual(mockPlanning);
      expect(mockPlanningRepository.findByDate).toHaveBeenCalled();
    });

    it('should return null when no planning exists', async () => {
      mockPlanningRepository.findByDate.mockResolvedValue(null);

      const result = await planningService.getTodayPlanning();

      expect(result).toBeNull();
    });
  });

  describe('getPlanningByDate', () => {
    it('should return planning for specific date', async () => {
      mockPlanningRepository.findByDate.mockResolvedValue(mockPlanning);

      const result = await planningService.getPlanningByDate(new Date('2026-04-15'));

      expect(result).toEqual(mockPlanning);
    });
  });

  describe('createPlanning', () => {
    it('should create planning when none exists', async () => {
      mockPlanningRepository.findByDate.mockResolvedValue(null);
      mockPlanningRepository.create.mockResolvedValue(mockPlanning);

      const result = await planningService.createPlanning(new Date('2026-04-15'));

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockPlanning);
    });

    it('should return error when planning already exists', async () => {
      mockPlanningRepository.findByDate.mockResolvedValue(mockPlanning);

      const result = await planningService.createPlanning(new Date('2026-04-15'));

      expect(result.success).toBe(false);
      expect(result.error).toBe('A planning already exists for this date');
      expect(mockPlanningRepository.create).not.toHaveBeenCalled();
    });
  });

  describe('getRecentPlannings', () => {
    it('should return recent plannings', async () => {
      const plannings = [mockPlanning];
      mockPlanningRepository.findAll.mockResolvedValue(plannings);

      const result = await planningService.getRecentPlannings(10);

      expect(result).toEqual(plannings);
      expect(mockPlanningRepository.findAll).toHaveBeenCalledWith({ limit: 10 });
    });

    it('should use default limit of 30', async () => {
      mockPlanningRepository.findAll.mockResolvedValue([]);

      await planningService.getRecentPlannings();

      expect(mockPlanningRepository.findAll).toHaveBeenCalledWith({ limit: 30 });
    });
  });

  describe('deletePlanning', () => {
    it('should delete existing planning', async () => {
      mockPlanningRepository.findById.mockResolvedValue(mockPlanning);
      mockPlanningRepository.deleteById.mockResolvedValue(mockPlanning);

      const result = await planningService.deletePlanning('planning-1');

      expect(result.success).toBe(true);
      expect(mockPlanningRepository.deleteById).toHaveBeenCalledWith('planning-1');
    });

    it('should return error when planning not found', async () => {
      mockPlanningRepository.findById.mockResolvedValue(null);

      const result = await planningService.deletePlanning('nonexistent');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Planning not found');
      expect(mockPlanningRepository.deleteById).not.toHaveBeenCalled();
    });
  });
});
