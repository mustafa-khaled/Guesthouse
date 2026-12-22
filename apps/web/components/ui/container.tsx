import { cn } from '@/lib/utils';

type ContainerElement = 'div' | 'nav' | 'section' | 'main' | 'article' | 'header' | 'footer';

type ContainerProps = React.HTMLAttributes<HTMLElement> & {
  as?: ContainerElement;
};

export function Container({ as = 'div', className, ...props }: ContainerProps) {
  const Component = as;

  return (
    <Component
      className={cn('mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10', className)}
      {...props}
    />
  );
}
