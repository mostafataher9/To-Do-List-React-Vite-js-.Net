export function TodoForm() {
    return (
        <section>
         <form className="w-[300px] flex flex-col gap-8 p-8 bg-white rounded-lg">  
            <h3 className="text-xl font-semibold">New To-Do</h3>
                <input 
                    type="text" 
                    className="w-full text-base px-3 py-2 border border-gray-300 rounded-lg" 
                    name="Name" 
                    placeholder="Name" 
                    aria-label="Name" 
                    autoComplete="off"
                />

                <textarea 
                    className="w-full text-base px-3 py-2 rounded-lg border border-gray-300 resize-y min-h-20" 
                    aria-label="Description"
                    placeholder="Description"
                    rows= '3'
                ></textarea>
                
            <div className="flex flex-row gap-4 mb-4">
            {/*inorder the deadline and priority to be beside each other in a row organized: each one must be flex-1 flex-col inside flex flex-row*/}
                <label htmlFor="deadline" className="flex-1 text-left flex flex-col font-semibold">
                    Deadline
                    {/* id="deadline" for the duration(date) */}
                    <input
                        type="date"
                        id="deadline"
                        name="deadline"
                        className="w-full text-base px-3 rounded-lg border border-gray-300"
                        aria-label="Task due date"
                        defaultValue={new Date().toISOString().slice(0,10)}
                    />
                </label>
                <label htmlFor="priority" className="flex-1 text-left flex flex-col font-semibold">
                    Priority
                    <select 
                        id="priority" 
                        name="priority" 
                        className="w-full text-base px-3 rounded-lg border border-gray-300" 
                        aria-label="Task priority" 
                        defaultValue="none" 
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </label>
                </div>
                <div>
                <button 
                    type="submit" 
                    className="w-full border border-black rounded-lg bg-gray-900 hover:bg-indigo-900 text-black-500 px-6 py-3 rounded-xl text-base font-medium cursor-pointer transition-colors duration-250">
                    Add
                </button>
                </div>      
            </form>
      </section>
      );
      }
