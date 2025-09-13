export function TodoForm() {
    return (
        <section>
            <h3 className="text-xl font-semibold mb-4">New To-Do</h3>
       
        <form className="flex flex-col gap-4">
            <input 
                type="text" 
                className="text-base p-2 rounded-lg border border-gray-300 box-border mb-2" 
                name="Name" 
                placeholder="Name" 
                aria-label="Name" 
                autoComplete="off"
            />

            <textarea 
                className="text-base p-2 rounded-lg border border-gray-300 box-border resize-y min-h-20" 
                aria-label="Description" 
                placeholder="Description"
            ></textarea>
            
           <div className="flex flex-row gap-2">
            <label htmlFor="deadline" className="flex flex-col font-semibold">
                Deadline
                {/* id="deadline" for the duration(date) */}
                <input
                    type="date"
                    id="deadline"
                    name="deadline"
                    className="text-base p-2 rounded-lg border border-gray-300 mt-1 mr-4"
                    aria-label="Task due date"
                    defaultValue={new Date().toISOString().slice(0,10)}
                />
            </label>
            <label htmlFor="priority" className="flex flex-col font-semibold">
                Priority
                <select 
                    id="priority" 
                    name="priority" 
                    className="text-base p-2 rounded-lg border border-gray-300 mt-1" 
                    aria-label="Task priority" 
                    defaultValue="none"
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </label>
            
            <button 
                type="submit" 
                className="bg-indigo-600 hover:bg-indigo-700 text-white border-none px-6 py-3 rounded-lg text-base font-medium cursor-pointer transition-colors duration-250"
            >
                Add
            </button>
        </div>
     </form>
      </section>
      );
      }
