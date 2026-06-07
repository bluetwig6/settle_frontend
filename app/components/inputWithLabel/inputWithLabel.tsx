import styles from './inputWithLabel.module.css'

type InputWithLabelProps = {
  name: string;
  label: string;
  placeholder: string;
  errors: string[] | undefined;
  type: string
}

export const InputWithLabel = ({ name, label, placeholder, type, errors }: InputWithLabelProps) => {
  return (
    <div className={styles.outerWrapper}>
      <div className={styles.wrapper}>
        <label htmlFor={name} className={styles.label}>{label}</label>
        <input id={name} name={name} placeholder={placeholder} className={styles.inputBox} type={type}/>
      </div>
        {errors && <span className={styles.error}>{errors[0]}</span>}
    </div>
  )
}