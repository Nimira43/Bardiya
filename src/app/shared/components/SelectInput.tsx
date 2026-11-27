import clsx from 'clsx'
import { useController, type FieldValues, type UseControllerProps } from 'react-hook-form'

type Props <T extends FieldValues>= { 
  type?: string
  label: string
  options: {key: string, label: string} []
} & UseControllerProps<T>

export default function SelectInput<T extends FieldValues>(props: Props<T>) {
  const { field, fieldState} = useController({...props})

  return (
    <div className='flex flex-col gap-1 w-full text-left'>
      <label className="floating-label">
        <span>{props.label}</span>
        <select
          {...field}
          value={field.value || `Select a ${props.label}`}
          className={
            clsx('select select-lg w-full', {
              'input-error': !!fieldState.error,
              'input-success': !fieldState.error && fieldState.isDirty
            })
          }
        >
          <option disabled>
            Select a {props.label}
          </option>
          {props.options.map(option => (
            <option
              key={option.key}
              value={option.key}
            >
              {option.label}
            </option>
          ))}
        </select>
      </label>
      {fieldState.error && (
        <div className='text-error text-sm'>
          {fieldState.error.message}
        </div>
      )}
    </div>
  )
}