import { Loader2 } from 'lucide-react';
import { cx } from '@/lib/format';

const VARIANT_CLASS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  accent: 'btn-accent',
  ghost: 'btn-ghost',
  danger: 'btn-danger',
};

export default function Button({
  as: Component = 'button',
  variant = 'primary',
  isLoading = false,
  className,
  children,
  disabled,
  ...props
}) {
  return (
    <Component
      className={cx(VARIANT_CLASS[variant], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </Component>
  );
}
