import styles from './largeButton.module.css'


type LargeButtonType = {
  type: "submit" | "reset" | "button" | undefined;
  children: string
}

export function LargeButton({type, children}: LargeButtonType) {
  return (
    <button type={type} className={styles.button}>{children}</button>
  )
}