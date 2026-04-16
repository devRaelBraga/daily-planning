import { taskRepository, planningRepository } from '@/repositories';
import * as taskService from '../task.service';
import type { Task, TaskWithComments, DailyPlanningWithRelations } from '@/types';

jest.mock('@/repositories', () => ({
  taskRepository: {
    findById: jest.fn(),
    findByPlanningId: jest.fn(),
    findByStatuses: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    deleteById: jest.fn(),
  },
  planningRepository: {
    findById: jest.fn(),
    findByDate: jest.fn(),
  },
}));

const mockTaskRepository = taskRepository as jest.Mocked<typeof taskRepository>;
const mockPlanningRepository = planningRepository as jest.Mocked<typeof planningRepository>;

describe('taskService', () => {
  const mockTask: Task = {
    id: 'task-1',
    dailyPlanningId: 'planning-1',
    title: 'Test Task',
    description: null,
    category: null,
    status: 'TODO',
    totalTimeSpentMinutes: 0,
    order: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockTaskWithComments: TaskWithComments = {
    ...mockTask,
    comments: [],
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

  describe('createTask', () => {
    it('should create task when planning exists', async () => {
      mockPlanningRepository.findById.mockResolvedValue(mockPlanning);
      mockTaskRepository.create.mockResolvedValue(mockTask);

      const result = await taskService.createTask({
        dailyPlanningId: 'planning-1',
        title: 'New Task',
      });

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockTask);
    });

    it('should return error when planning not found', async () => {
      mockPlanningRepository.findById.mockResolvedValue(null);

      const result = await taskService.createTask({
        dailyPlanningId: 'nonexistent',
        title: 'New Task',
      });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Planning not found');
    });

    it('should return error when title is empty', async () => {
      mockPlanningRepository.findById.mockResolvedValue(mockPlanning);

      const result = await taskService.createTask({
        dailyPlanningId: 'planning-1',
        title: '   ',
      });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Task title is required');
    });
  });

  describe('updateTask', () => {
    it('should update existing task', async () => {
      const updatedTask = { ...mockTask, title: 'Updated Title' };
      mockTaskRepository.findById.mockResolvedValue(mockTaskWithComments);
      mockTaskRepository.update.mockResolvedValue(updatedTask);

      const result = await taskService.updateTask('task-1', { title: 'Updated Title' });

      expect(result.success).toBe(true);
      expect(result.data?.title).toBe('Updated Title');
    });

    it('should return error when task not found', async () => {
      mockTaskRepository.findById.mockResolvedValue(null);

      const result = await taskService.updateTask('nonexistent', { title: 'Updated' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Task not found');
    });

    it('should return error when title is empty', async () => {
      mockTaskRepository.findById.mockResolvedValue(mockTaskWithComments);

      const result = await taskService.updateTask('task-1', { title: '   ' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Task title cannot be empty');
    });
  });

  describe('addTimeToTask', () => {
    it('should add time to task', async () => {
      const updatedTask = { ...mockTask, totalTimeSpentMinutes: 30 };
      mockTaskRepository.findById.mockResolvedValue(mockTaskWithComments);
      mockTaskRepository.update.mockResolvedValue(updatedTask);

      const result = await taskService.addTimeToTask('task-1', 30);

      expect(result.success).toBe(true);
      expect(mockTaskRepository.update).toHaveBeenCalledWith('task-1', {
        totalTimeSpentMinutes: 30,
      });
    });

    it('should return error when minutes is not positive', async () => {
      const result = await taskService.addTimeToTask('task-1', 0);

      expect(result.success).toBe(false);
      expect(result.error).toBe('Minutes must be positive');
    });

    it('should return error when task not found', async () => {
      mockTaskRepository.findById.mockResolvedValue(null);

      const result = await taskService.addTimeToTask('nonexistent', 30);

      expect(result.success).toBe(false);
      expect(result.error).toBe('Task not found');
    });
  });

  describe('deleteTask', () => {
    it('should delete existing task', async () => {
      mockTaskRepository.findById.mockResolvedValue(mockTaskWithComments);
      mockTaskRepository.deleteById.mockResolvedValue(mockTask);

      const result = await taskService.deleteTask('task-1');

      expect(result.success).toBe(true);
      expect(mockTaskRepository.deleteById).toHaveBeenCalledWith('task-1');
    });

    it('should return error when task not found', async () => {
      mockTaskRepository.findById.mockResolvedValue(null);

      const result = await taskService.deleteTask('nonexistent');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Task not found');
    });
  });

  describe('getRolloverTasks', () => {
    it('should return tasks with pending statuses from previous workday', async () => {
      const pendingTasks = [
        { ...mockTask, status: 'TODO' as const },
        { ...mockTask, id: 'task-2', status: 'IN_PROGRESS' as const },
        { ...mockTask, id: 'task-3', status: 'BLOCKED' as const },
      ];

      mockPlanningRepository.findByDate.mockResolvedValue(mockPlanning);
      mockTaskRepository.findByStatuses.mockResolvedValue(pendingTasks);

      const result = await taskService.getRolloverTasks(new Date('2026-04-15'));

      expect(result).toEqual(pendingTasks);
      expect(mockTaskRepository.findByStatuses).toHaveBeenCalledWith('planning-1', [
        'TODO',
        'IN_PROGRESS',
        'BLOCKED',
      ]);
    });

    it('should return empty array when no previous planning exists', async () => {
      mockPlanningRepository.findByDate.mockResolvedValue(null);

      const result = await taskService.getRolloverTasks(new Date('2026-04-15'));

      expect(result).toEqual([]);
    });
  });

  describe('rolloverTasks', () => {
    it('should copy tasks to new planning', async () => {
      mockPlanningRepository.findById.mockResolvedValue(mockPlanning);
      mockTaskRepository.findById.mockResolvedValue(mockTaskWithComments);
      mockTaskRepository.create.mockResolvedValue(mockTask);

      const result = await taskService.rolloverTasks('planning-1', ['task-1', 'task-2']);

      expect(result.success).toBe(true);
      expect(mockTaskRepository.create).toHaveBeenCalledTimes(2);
    });

    it('should return error when target planning not found', async () => {
      mockPlanningRepository.findById.mockResolvedValue(null);

      const result = await taskService.rolloverTasks('nonexistent', ['task-1']);

      expect(result.success).toBe(false);
      expect(result.error).toBe('Target planning not found');
    });
  });
});
