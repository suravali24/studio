'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send, StickyNote } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import EphemeralMessage from '@/components/ephemeral-message';
import { bookText } from '@/lib/book-text';

const formSchema = z.object({
  message: z.string().min(1, { message: 'Note cannot be empty.' }),
});

export default function Home() {
  const [ephemeralMessage, setEphemeralMessage] = useState<string | null>(null);
  const [isMessageVisible, setIsMessageVisible] = useState(false);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setEphemeralMessage(values.message);
    setIsMessageVisible(true);
    form.reset();
    setIsPopoverOpen(false);

    setTimeout(() => {
      setIsMessageVisible(false);
    }, 1800);

    setTimeout(() => {
      setEphemeralMessage(null);
    }, 2000);
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3 bg-background/80 backdrop-blur-sm border-b">
        <h1 className="text-xl font-headline font-semibold tracking-tight">Ephemeron Reader</h1>
        <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Add a note">
              <StickyNote className="h-5 w-5" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="end">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center space-x-2">
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem className="flex-grow">
                      <FormControl>
                        <Input placeholder="Ephemeral note..." {...field} autoComplete="off" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" size="icon" aria-label="Send Note">
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </Form>
          </PopoverContent>
        </Popover>
      </header>

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <article className="max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold mb-8 border-b pb-4">Chapter 1</h2>
          <div className="space-y-6">
            {bookText.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-lg text-foreground/90 text-justify leading-relaxed tracking-wide">
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </main>

      <EphemeralMessage message={ephemeralMessage} isVisible={isMessageVisible} />

      <footer className="text-center py-6 text-muted-foreground text-sm border-t">
        <p>End of Chapter.</p>
      </footer>
    </div>
  );
}
