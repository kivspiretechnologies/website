import { ChevronDown } from 'lucide-react'
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'

const controlClasses =
  'w-full rounded-xl border border-line bg-white/5 px-4 py-3 text-sm text-fg placeholder:text-muted/60 transition focus:border-cyan/60 focus:bg-white/[0.07] focus:outline-none'

type FieldShellProps = {
  label: string
  htmlFor: string
  error?: string
  hint?: ReactNode
  required?: boolean
  children: ReactNode
  className?: string
}

export function FieldShell({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
  className = '',
}: FieldShellProps) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-medium text-muted"
      >
        {label}
        {required ? <span className="text-cyan"> *</span> : null}
      </label>
      {children}
      {hint && !error ? <p className="mt-1.5 text-xs text-muted/80">{hint}</p> : null}
      {error ? <p className="mt-1.5 text-xs text-rose-400">{error}</p> : null}
    </div>
  )
}

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
  hint?: ReactNode
  containerClassName?: string
}

export function TextField({
  label,
  error,
  hint,
  containerClassName,
  id,
  required,
  ...rest
}: TextFieldProps) {
  const fieldId = id ?? `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  return (
    <FieldShell
      label={label}
      htmlFor={fieldId}
      error={error}
      hint={hint}
      required={required}
      className={containerClassName}
    >
      <input
        id={fieldId}
        className={`${controlClasses} ${error ? 'border-rose-400/70' : ''}`}
        aria-invalid={error ? true : undefined}
        required={required}
        {...rest}
      />
    </FieldShell>
  )
}

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
  error?: string
  hint?: ReactNode
  containerClassName?: string
}

export function TextAreaField({
  label,
  error,
  hint,
  containerClassName,
  id,
  required,
  rows = 5,
  ...rest
}: TextAreaProps) {
  const fieldId = id ?? `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  return (
    <FieldShell
      label={label}
      htmlFor={fieldId}
      error={error}
      hint={hint}
      required={required}
      className={containerClassName}
    >
      <textarea
        id={fieldId}
        rows={rows}
        className={`${controlClasses} resize-y ${error ? 'border-rose-400/70' : ''}`}
        aria-invalid={error ? true : undefined}
        required={required}
        {...rest}
      />
    </FieldShell>
  )
}

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string
  error?: string
  hint?: ReactNode
  containerClassName?: string
  placeholder?: string
  options: readonly string[]
}

export function SelectField({
  label,
  error,
  hint,
  containerClassName,
  placeholder,
  options,
  id,
  required,
  ...rest
}: SelectFieldProps) {
  const fieldId = id ?? `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  return (
    <FieldShell
      label={label}
      htmlFor={fieldId}
      error={error}
      hint={hint}
      required={required}
      className={containerClassName}
    >
      <div className="relative">
        <select
          id={fieldId}
          className={`${controlClasses} appearance-none pr-10 ${
            error ? 'border-rose-400/70' : ''
          }`}
          aria-invalid={error ? true : undefined}
          required={required}
          {...rest}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((option) => (
            <option key={option} value={option} className="bg-surface text-fg">
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
      </div>
    </FieldShell>
  )
}

type CheckboxProps = {
  id: string
  checked: boolean
  onChange: (checked: boolean) => void
  children: ReactNode
  error?: string
}

export function CheckboxField({ id, checked, onChange, children, error }: CheckboxProps) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm text-muted">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer appearance-none rounded border border-line bg-white/5 transition checked:border-cyan checked:bg-cyan"
          aria-invalid={error ? true : undefined}
        />
        <span>{children}</span>
      </label>
      {error ? <p className="mt-1.5 text-xs text-rose-400">{error}</p> : null}
    </div>
  )
}
