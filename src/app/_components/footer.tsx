import { HeartIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-auto">
      <div className="flex flex-col gap-1">
        <div className="flex gap-1 items-center justify-center text-sm">
          <p>Made with</p>

          <HeartIcon
            className="text-red-500"
            fill="currentColor"
            size={18}
          />

          <p>by Lucas Sachs</p>
        </div>

        <div className="flex gap-1 items-center justify-center">
          <Link
            href="https://www.linkedin.com/in/lucas-sachs-215b87261"
            target="_blank"
            prefetch={false}
          >
            <Image
              src="/linkedin.svg"
              alt="Linkedin Logo"
              width={18}
              height={18}
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}
