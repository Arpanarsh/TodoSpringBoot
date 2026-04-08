package com.example.todo.service;

import com.example.todo.exception.ResourceNotFoundException;
import com.example.todo.model.Task;
import com.example.todo.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    // Get all tasks (newest first)
    public List<Task> getAllTasks() {
        return taskRepository.findAllByOrderByCreatedAtDesc();
    }

    // Get tasks filtered by status and/or priority
    public List<Task> getFilteredTasks(Task.Status status, Task.Priority priority) {
        if (status != null && priority != null) {
            return taskRepository.findByStatusAndPriority(status, priority);
        } else if (status != null) {
            return taskRepository.findByStatus(status);
        } else if (priority != null) {
            return taskRepository.findByPriority(priority);
        }
        return getAllTasks();
    }

    // Get single task by ID
    public Task getTaskById(Long id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));
    }

    // Create a new task
    public Task createTask(Task task) {
        return taskRepository.save(task);
    }

    // Update an existing task
    public Task updateTask(Long id, Task updatedTask) {
        Task existing = getTaskById(id);
        existing.setTitle(updatedTask.getTitle());
        existing.setDescription(updatedTask.getDescription());
        existing.setPriority(updatedTask.getPriority());
        existing.setStatus(updatedTask.getStatus());
        existing.setDueDate(updatedTask.getDueDate());
        return taskRepository.save(existing);
    }

    // Toggle task status between PENDING and COMPLETED
    public Task toggleStatus(Long id) {
        Task task = getTaskById(id);
        if (task.getStatus() == Task.Status.PENDING) {
            task.setStatus(Task.Status.COMPLETED);
        } else {
            task.setStatus(Task.Status.PENDING);
        }
        return taskRepository.save(task);
    }

    // Delete a task
    public void deleteTask(Long id) {
        Task task = getTaskById(id);
        taskRepository.delete(task);
    }

    // Get task statistics
    public TaskStats getStats() {
        long total = taskRepository.count();
        long completed = taskRepository.findByStatus(Task.Status.COMPLETED).size();
        long pending = taskRepository.findByStatus(Task.Status.PENDING).size();
        return new TaskStats(total, completed, pending);
    }

    public record TaskStats(long total, long completed, long pending) {}
}
