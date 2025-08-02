import { useState, useEffect } from 'react';
import { Task, TaskFilter } from '@/types/task';
import { useToast } from '@/hooks/use-toast';

const STORAGE_KEY = 'todo-tasks';

export const useTaskStore = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskFilter>({ status: 'all', priority: 'all', search: '' });
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Load tasks from localStorage on mount
  useEffect(() => {
    try {
      const storedTasks = localStorage.getItem(STORAGE_KEY);
      if (storedTasks) {
        const parsedTasks = JSON.parse(storedTasks);
        setTasks(parsedTasks);
      }
    } catch (error) {
      console.error('Error loading tasks from localStorage:', error);
      toast({
        title: 'Error',
        description: 'Failed to load tasks from storage',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      } catch (error) {
        console.error('Error saving tasks to localStorage:', error);
        toast({
          title: 'Error',
          description: 'Failed to save tasks to storage',
          variant: 'destructive',
        });
      }
    }
  }, [tasks, isLoading, toast]);

  const createTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: now,
      updatedAt: now,
    };

    setTasks(prev => [newTask, ...prev]);
    toast({
      title: 'Task Created',
      description: `"${taskData.title}" has been added to your tasks`,
    });
    return newTask;
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.id === id 
        ? { ...task, ...updates, updatedAt: new Date().toISOString() }
        : task
    ));
    
    const task = tasks.find(t => t.id === id);
    toast({
      title: 'Task Updated',
      description: `"${task?.title}" has been updated`,
    });
  };

  const deleteTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    setTasks(prev => prev.filter(task => task.id !== id));
    toast({
      title: 'Task Deleted',
      description: `"${task?.title}" has been removed`,
      variant: 'destructive',
    });
  };

  const toggleTaskStatus = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      const newStatus = task.status === 'open' ? 'complete' : 'open';
      updateTask(id, { status: newStatus });
      toast({
        title: newStatus === 'complete' ? 'Task Completed!' : 'Task Reopened',
        description: `"${task.title}" is now ${newStatus}`,
        variant: newStatus === 'complete' ? 'default' : 'default',
      });
    }
  };

  // Filter tasks based on current filter
  const filteredTasks = tasks.filter(task => {
    if (filter.status && filter.status !== 'all' && task.status !== filter.status) {
      return false;
    }
    if (filter.priority && filter.priority !== 'all' && task.priority !== filter.priority) {
      return false;
    }
    if (filter.search && !task.title.toLowerCase().includes(filter.search.toLowerCase()) && 
        !task.description.toLowerCase().includes(filter.search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    filter,
    setFilter,
    isLoading,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
  };
};