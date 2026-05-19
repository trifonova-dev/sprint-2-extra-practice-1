import {TaskType} from "./Todolist.tsx";
import {FilterValuesType} from "./App.tsx";

export const getFilterTasks = (tasks: TaskType[], filter: FilterValuesType) => {
    let tasksForTodolist = tasks;

    if (filter === "active") {
        tasksForTodolist = tasks.filter(t => !t.isDone);
    }
    if (filter === "completed") {
        tasksForTodolist = tasks.filter(t => t.isDone);
    }
    return tasksForTodolist;
}