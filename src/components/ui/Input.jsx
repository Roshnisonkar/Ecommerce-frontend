import { forwardRef } from 'react';
import { cx } from '@/lib/format';

const Input = forwardRef(({ label, error, className, id, rightElement, ...props }, ref) => {
  const inputId = id || props.name;
  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="label">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={inputId}
          ref={ref}
          className={cx(
            'input',
            rightElement && 'pr-10',
            error && 'border-error focus:border-error focus:ring-error'
          )}
          {...props}
        />
        {rightElement && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">{rightElement}</div>
        )}
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
