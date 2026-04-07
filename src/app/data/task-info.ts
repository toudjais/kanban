export interface TaskInfo {
  id: number;
  title: string;
  description: string;
  status: 'TODO' | 'DOING' | 'DONE';
}
