import { Task } from '@/types/task';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle2, 
  Circle, 
  Calendar, 
  Edit, 
  Trash2,
  AlertCircle,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onToggleStatus: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const getPriorityColor = (priority: Task['priority']) => {
  switch (priority) {
    case 'high':
      return 'destructive';
    case 'medium':
      return 'default';
    case 'low':
      return 'secondary';
    default:
      return 'secondary';
  }
};

const getPriorityIcon = (priority: Task['priority']) => {
  switch (priority) {
    case 'high':
      return AlertCircle;
    case 'medium':
      return Clock;
    case 'low':
      return Circle;
    default:
      return Circle;
  }
};

export const TaskCard = ({ task, onToggleStatus, onEdit, onDelete }: TaskCardProps) => {
  const isOverdue = new Date(task.dueDate) < new Date() && task.status === 'open';
  const PriorityIcon = getPriorityIcon(task.priority);

  return (
    <Card 
      className={cn(
        "p-4 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 animate-slide-in",
        "group cursor-pointer border-l-4",
        task.status === 'complete' 
          ? "border-l-success bg-gradient-to-r from-success/5 to-background opacity-75" 
          : isOverdue 
            ? "border-l-destructive bg-gradient-to-r from-destructive/5 to-background"
            : "border-l-primary bg-gradient-to-r from-primary/5 to-background"
      )}
    >
      <div className="flex items-start gap-3">
        <Button
          variant="ghost"
          size="sm"
          className="p-0 h-6 w-6 rounded-full hover:bg-primary/10"
          onClick={() => onToggleStatus(task.id)}
        >
          {task.status === 'complete' ? (
            <CheckCircle2 className="h-5 w-5 text-success" />
          ) : (
            <Circle className="h-5 w-5 text-muted-foreground hover:text-primary" />
          )}
        </Button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3 className={cn(
                "font-semibold text-foreground leading-tight mb-1",
                task.status === 'complete' && "line-through text-muted-foreground"
              )}>
                {task.title}
              </h3>
              {task.description && (
                <p className={cn(
                  "text-sm text-muted-foreground line-clamp-2",
                  task.status === 'complete' && "line-through"
                )}>
                  {task.description}
                </p>
              )}
            </div>

            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 hover:bg-primary/10"
                onClick={() => onEdit(task)}
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 hover:bg-destructive/10"
                onClick={() => onDelete(task.id)}
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-3">
            <Badge 
              variant={getPriorityColor(task.priority)}
              className="text-xs flex items-center gap-1"
            >
              <PriorityIcon className="h-3 w-3" />
              {task.priority}
            </Badge>

            <div className={cn(
              "flex items-center gap-1 text-xs",
              isOverdue ? "text-destructive" : "text-muted-foreground"
            )}>
              <Calendar className="h-3 w-3" />
              {new Date(task.dueDate).toLocaleDateString()}
              {isOverdue && task.status === 'open' && (
                <span className="text-destructive font-medium">(Overdue)</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};