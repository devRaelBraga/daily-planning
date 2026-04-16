import { commentRepository, taskRepository } from '@/repositories';
import * as commentService from '../comment.service';
import type { TaskComment, TaskWithComments } from '@/types';

jest.mock('@/repositories', () => ({
  commentRepository: {
    findById: jest.fn(),
    findByTaskId: jest.fn(),
    create: jest.fn(),
    deleteById: jest.fn(),
  },
  taskRepository: {
    findById: jest.fn(),
  },
}));

const mockCommentRepository = commentRepository as jest.Mocked<typeof commentRepository>;
const mockTaskRepository = taskRepository as jest.Mocked<typeof taskRepository>;

describe('commentService', () => {
  const mockComment: TaskComment = {
    id: 'comment-1',
    taskId: 'task-1',
    content: 'Test comment',
    createdAt: new Date(),
  };

  const mockTask: TaskWithComments = {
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
    comments: [],
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('addComment', () => {
    it('should create comment when task exists', async () => {
      mockTaskRepository.findById.mockResolvedValue(mockTask);
      mockCommentRepository.create.mockResolvedValue(mockComment);

      const result = await commentService.addComment('task-1', 'New comment');

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockComment);
    });

    it('should return error when content is empty', async () => {
      const result = await commentService.addComment('task-1', '   ');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Comment content is required');
      expect(mockTaskRepository.findById).not.toHaveBeenCalled();
    });

    it('should return error when task not found', async () => {
      mockTaskRepository.findById.mockResolvedValue(null);

      const result = await commentService.addComment('nonexistent', 'Comment');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Task not found');
    });
  });

  describe('getTaskComments', () => {
    it('should return comments for task', async () => {
      const comments = [mockComment];
      mockCommentRepository.findByTaskId.mockResolvedValue(comments);

      const result = await commentService.getTaskComments('task-1');

      expect(result).toEqual(comments);
    });
  });

  describe('deleteComment', () => {
    it('should delete existing comment', async () => {
      mockCommentRepository.findById.mockResolvedValue(mockComment);
      mockCommentRepository.deleteById.mockResolvedValue(mockComment);

      const result = await commentService.deleteComment('comment-1');

      expect(result.success).toBe(true);
      expect(mockCommentRepository.deleteById).toHaveBeenCalledWith('comment-1');
    });

    it('should return error when comment not found', async () => {
      mockCommentRepository.findById.mockResolvedValue(null);

      const result = await commentService.deleteComment('nonexistent');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Comment not found');
    });
  });
});
