import { createContext } from "react";
import useTasks from "../hooks/useTasks";
import useIncomoleteTaskScroll from "../hooks/useIncompleteTaskScroll";

export const TasksContext = createContext({});

export const TasksProvider = (props) => {
   const { children } = props;

   const {
      tasks,
      filteredTasks,
      deleteTask,
      deleteAllTasks,
      toggleTaskComplete,
      newTaskTitle,
      setNewTaskTitle,
      searchQuery,
      setSearchQuery,
      newTaskInputRef,
      addTask,
      disappearingTaskId,
      appearingTaskId,
   } = useTasks();

   const {
      firstIncompleteTaskRef,
      firtsIncompleteTaskId,
   } = useIncomoleteTaskScroll(tasks);

   return (
      <TasksContext.Provider
         value={{
            tasks,
            filteredTasks,
            firstIncompleteTaskRef,
            firtsIncompleteTaskId,
            deleteTask,
            deleteAllTasks,
            toggleTaskComplete,
            newTaskTitle,
            setNewTaskTitle,
            searchQuery,
            setSearchQuery,
            newTaskInputRef,
            addTask,
            disappearingTaskId,
            appearingTaskId,
         }}
      >
         {children}
      </TasksContext.Provider>
   )
}
