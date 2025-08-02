import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle2, Plus, Search } from 'lucide-react';

interface EmptyStateProps {
  type: 'no-tasks' | 'no-results';
  onCreateTask?: () => void;
  onClearFilters?: () => void;
}

export const EmptyState = ({ type, onCreateTask, onClearFilters }: EmptyStateProps) => {
  if (type === 'no-results') {
    return (
      <Card className="p-8 text-center animate-fade-in">
        <div className="flex flex-col items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No tasks found
            </h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or search criteria to find what you're looking for.
            </p>
            <Button onClick={onClearFilters} variant="outline">
              Clear Filters
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-8 text-center animate-fade-in">
      <div className="flex flex-col items-center gap-4">
        <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
          <CheckCircle2 className="h-10 w-10 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Welcome to your Todo App!
          </h3>
          <p className="text-muted-foreground mb-6 max-w-md">
            You haven't created any tasks yet. Start organizing your work by creating your first task.
          </p>
          <Button onClick={onCreateTask} className="gap-2">
            <Plus className="h-4 w-4" />
            Create Your First Task
          </Button>
        </div>
      </div>
    </Card>
  );
};