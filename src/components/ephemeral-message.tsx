'use client';

import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { MessageSquareText } from 'lucide-react';

interface EphemeralMessageProps {
  message: string | null;
  isVisible: boolean;
}

export default function EphemeralMessage({ message, isVisible }: EphemeralMessageProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      className={cn(
        'fixed bottom-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-200 ease-in-out',
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      )}
      aria-live="polite"
      role="status"
    >
      <Card className="bg-secondary shadow-lg dark:bg-muted">
        <CardContent className="p-3 px-4 flex items-center gap-2">
          <MessageSquareText className="h-4 w-4 text-secondary-foreground/80 shrink-0" />
          <p className="text-secondary-foreground font-medium">{message}</p>
        </CardContent>
      </Card>
    </div>
  );
}
