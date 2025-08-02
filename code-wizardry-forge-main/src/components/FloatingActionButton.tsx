import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FloatingActionButtonProps {
  onClick: () => void;
  className?: string;
}

export const FloatingActionButton = ({ onClick, className }: FloatingActionButtonProps) => {
  return (
    <Button
      onClick={onClick}
      size="lg"
      className={cn(
        "fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg",
        "bg-gradient-to-r from-primary to-primary-glow",
        "hover:shadow-xl hover:shadow-primary/25 hover:scale-110",
        "transition-all duration-300 animate-pulse-glow z-50",
        className
      )}
    >
      <Plus className="h-6 w-6" />
    </Button>
  );
};