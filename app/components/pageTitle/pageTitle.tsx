import styles from './pageTitle.module.css'

type pageTitleProps = {
  children: string
}

export const PageTitle = ({ children }: pageTitleProps) => {
  return <h1 className={styles.pageTitle}>{children}</h1>
}