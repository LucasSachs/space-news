import { NewspaperIcon, SendIcon } from 'lucide-react';
import { Navbar } from './navbar';
import { ButtonWithIcon } from '@/components/ui/button-with-icon';

export function Header() {
  return (
    <header className="grid grid-cols-3">
      <div className="flex items-center gap-2">
        <NewspaperIcon />
        <p className="font-semibold">News App</p>
      </div>

      <div className="mx-auto">
        <Navbar />
      </div>

      <div className="ml-auto">
        <ButtonWithIcon icon={SendIcon}>
          <p>Contact me</p>
        </ButtonWithIcon>
      </div>
    </header>
  );
}
