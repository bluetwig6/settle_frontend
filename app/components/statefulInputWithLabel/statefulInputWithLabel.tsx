import styles from './statefulInputWithLabel.module.css'

type InputWithLabelProps = {
  name: string;
  label: string;
  placeholder: string;
  errors: string[] | undefined;
  type: string,
  value: string,
  handleValueChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export const StatefulInputWithLabel = ({ name, label, placeholder, type, errors, value, handleValueChange }: InputWithLabelProps) => {
  return (
    <div className={styles.outerWrapper}>
      <div className={styles.wrapper}>
        <label htmlFor={name} className={styles.label}>{label}</label>
        <input id={name} name={name} placeholder={placeholder} className={styles.inputBox} type={type} onChange={handleValueChange} />
      </div>
        {errors && <span className={styles.error}>{errors[0]}</span>}
    </div>
  )
}