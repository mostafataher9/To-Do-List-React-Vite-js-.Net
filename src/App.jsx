import {TodoForm} from './components/TodoForm/TodoForm'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.App}>
     <header className={styles.Header}>
       <img src="/to-do.png" alt="App Logo" className={styles.Logo} />
       
       <h1 className={styles.Title}>Todo List</h1>
     </header>

     <div className="bg-white border border-1 rounded-md place-items-center p-4 bg-white/10 dark:bg-gray-800/50 rounded-2xl">
        <TodoForm />
     </div>
    </div>
  )
}

export default App
