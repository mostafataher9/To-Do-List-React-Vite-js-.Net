import {TodoForm} from './components/TodoForm/TodoForm'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.App}>
     <header className={styles.Header}>
       <img src="/to-do.png" alt="App Logo" className={styles.Logo} />
       <h1 className={styles.Title}>Todo List</h1>
     </header>
     
     <div className={styles.AppContainer}>
        <TodoForm />
     </div>
    </div>
  )
}

export default App
