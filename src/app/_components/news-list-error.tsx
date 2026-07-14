import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircleIcon } from 'lucide-react';

export function NewsListError() {
  return (
    <Alert
      variant="destructive"
      className="m-auto max-w-2/3 md:max-w-1/2"
    >
      <AlertCircleIcon />
      <AlertTitle>An error occurred</AlertTitle>
      <AlertDescription>Unable to retrieve the news at this time. Please try again later.</AlertDescription>
    </Alert>
  );
}
