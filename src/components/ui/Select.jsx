import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { cx } from '@/lib/format';

const Select = forwardRef(({ label, error, className, id, children, ...props }, ref) => {
  const inputId = id || props.name;
  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="label">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={inputId}
          ref={ref}
          className={cx('input appearance-none pr-9', error && 'border-error focus:border-error')}
          {...props}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
});

Select.displayName = 'Select';
export default Select;
