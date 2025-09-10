import styles from '../.././App.module.css'
export function TodoForm() {
    return (
        <section>
            <h3> New To-Do </h3>
       
        

        <form className={styles.Form}>
            <input type="text" className={styles.Input} name="Name" placeholder="Name" aria-label="Name" auto-complete="off"/>
            <textarea className={styles.Textarea} aria-label="Description" placeholder="Description"></textarea>
           <div className="display-flex gflexDirectionRow gap10">
            <label htmlFor="deadline" className={styles.DateLabel}>
                Deadline
                {/* id="deadline" for the duration(date) */}
                <input
                    type="date"
                    id="deadline"
                    name="deadline"
                    className={styles.Date}
                    aria-label="Task due date"
                    defaultValue={new Date().toISOString().slice(0,10)}
                />
            </label>
            <label htmlFor="priority" className={styles.PriorityLabel}>
                Priority
                {/*defaultValue="none" so it is selected  by default */}
                <select id="priority" name="priority" className={styles.PrioritySelect} aria-label="Task priority" defaultValue="none">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                     <option value="high">High</option>
         </select>
        </label>
        <button type="submit" className={styles.Button}>Add</button>
        </div>
     </form>
      </section>
      );
      }
