import { generateSlackExport } from '../slack-export';
import type { Task, Meeting, TaskStatus } from '@/types';

describe('generateSlackExport', () => {
  const createTask = (overrides: Partial<Task> = {}): Task => ({
    id: 'task-1',
    dailyPlanningId: 'planning-1',
    title: 'Test Task',
    description: null,
    category: null,
    status: 'TODO' as TaskStatus,
    totalTimeSpentMinutes: 0,
    order: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  });

  const createMeeting = (overrides: Partial<Meeting> = {}): Meeting => ({
    id: 'meeting-1',
    dailyPlanningId: 'planning-1',
    title: 'Test Meeting',
    time: null,
    durationMinutes: null,
    done: false,
    order: 0,
    createdAt: new Date(),
    ...overrides,
  });

  it('should return Planejamento header for empty tasks', () => {
    const result = generateSlackExport({ tasks: [], meetings: [] });
    expect(result).toBe('Planejamento:');
  });

  it('should format a single TODO task without emoji', () => {
    const task = createTask({ title: 'My Task', status: 'TODO' });
    const result = generateSlackExport({ tasks: [task], meetings: [] });
    expect(result).toContain('Planejamento:');
    expect(result).toContain('- My Task');
    expect(result).not.toContain(':hourglass:');
  });

  it('should format a DONE task with checkmark emoji at the end', () => {
    const task = createTask({ title: 'Completed Task', status: 'DONE' });
    const result = generateSlackExport({ tasks: [task], meetings: [] });
    expect(result).toContain('- Completed Task :white_check_mark:');
  });

  it('should format an IN_PROGRESS task with loading emoji at the end', () => {
    const task = createTask({ title: 'Working Task', status: 'IN_PROGRESS' });
    const result = generateSlackExport({ tasks: [task], meetings: [] });
    expect(result).toContain('- Working Task :loading:');
  });

  it('should format a BLOCKED task with x emoji at the end', () => {
    const blockedTask = createTask({ title: 'Blocked Task', status: 'BLOCKED' });
    const result = generateSlackExport({ tasks: [blockedTask], meetings: [] });
    expect(result).toContain('- Blocked Task :x:');
  });

  it('should list all tasks under Planejamento', () => {
    const tasks = [
      createTask({ title: 'BFF Task', category: 'BFF' }),
      createTask({ id: 'task-2', title: 'Keystore Task', category: 'Keystore' }),
    ];
    const result = generateSlackExport({ tasks, meetings: [] });

    expect(result).toContain('Planejamento:');
    expect(result).toContain('- BFF Task');
    expect(result).toContain('- Keystore Task');
  });

  it('should format meetings under Reuniões header', () => {
    const meeting = createMeeting({ title: 'Standup' });
    const result = generateSlackExport({ tasks: [], meetings: [meeting] });

    expect(result).toContain('Reuniões:');
    expect(result).toContain('- Standup');
  });

  it('should format done meetings with checkmark at the end', () => {
    const meeting = createMeeting({ title: 'Done Meeting', done: true });
    const result = generateSlackExport({ tasks: [], meetings: [meeting] });
    expect(result).toContain('- Done Meeting :white_check_mark:');
  });

  it('should not include emoji for pending meetings', () => {
    const meeting = createMeeting({ title: 'Pending Meeting', done: false });
    const result = generateSlackExport({ tasks: [], meetings: [meeting] });
    expect(result).toContain('- Pending Meeting');
    expect(result).not.toContain('- Pending Meeting :');
  });

  it('should format complete planning with tasks and meetings', () => {
    const tasks = [
      createTask({ title: 'Done Task', status: 'DONE' }),
      createTask({ id: 'task-2', title: 'WIP Task', status: 'IN_PROGRESS' }),
      createTask({ id: 'task-3', title: 'Blocked', status: 'BLOCKED' }),
      createTask({ id: 'task-4', title: 'Todo Task', status: 'TODO' }),
    ];
    const meetings = [
      createMeeting({ title: 'Standup', done: true }),
      createMeeting({ id: 'meeting-2', title: 'Planning', done: false }),
    ];

    const result = generateSlackExport({ tasks, meetings });

    expect(result).toContain('Planejamento:');
    expect(result).toContain('- Done Task :white_check_mark:');
    expect(result).toContain('- WIP Task :loading:');
    expect(result).toContain('- Blocked :x:');
    expect(result).toContain('- Todo Task');
    expect(result).toContain('Reuniões:');
    expect(result).toContain('- Standup :white_check_mark:');
    expect(result).toContain('- Planning');
  });
});
