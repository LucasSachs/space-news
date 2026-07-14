import { ComponentProps, PropsWithChildren } from 'react';
import { Button } from './button';
import { LucideIcon } from 'lucide-react';

interface Props extends ComponentProps<typeof Button> {
  icon: LucideIcon;
}

export function ButtonWithIcon({ children, icon: Icon, ...props }: PropsWithChildren<Props>) {
  return (
    <Button {...props}>
      <Icon data-icon="inline-start" />

      {children}
    </Button>
  );
}
