import styles from "./Title.module.css"

interface TitleProps {
  userName: string
}

const Title = ({ userName }: TitleProps) => (
  <h1 className={styles.title}>Welcome Back, {userName}!</h1>
)

export default Title
