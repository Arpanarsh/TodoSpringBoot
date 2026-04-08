package com.example.todo;

import com.example.todo.model.Task;
import com.example.todo.repository.TaskRepository;
import com.example.todo.service.TaskService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class TodoApplicationTests {

    @Autowired
    private TaskService taskService;

    @Autowired
    private TaskRepository taskRepository;

    @Test
    void contextLoads() {
    }

    @Test
    void createAndRetrieveTask() {
        Task task = new Task("Test task", "Test description", Task.Priority.HIGH, null);
        Task saved = taskService.createTask(task);

        assertThat(saved.getId()).isNotNull();
        assertThat(saved.getTitle()).isEqualTo("Test task");
        assertThat(saved.getStatus()).isEqualTo(Task.Status.PENDING);
    }

    @Test
    void toggleTaskStatus() {
        Task task = new Task("Toggle test", null, Task.Priority.LOW, null);
        Task saved = taskService.createTask(task);

        assertThat(saved.getStatus()).isEqualTo(Task.Status.PENDING);

        Task toggled = taskService.toggleStatus(saved.getId());
        assertThat(toggled.getStatus()).isEqualTo(Task.Status.COMPLETED);

        Task toggledBack = taskService.toggleStatus(saved.getId());
        assertThat(toggledBack.getStatus()).isEqualTo(Task.Status.PENDING);
    }

    @Test
    void deleteTask() {
        Task task = new Task("Delete me", null, Task.Priority.MEDIUM, null);
        Task saved = taskService.createTask(task);
        Long id = saved.getId();

        taskService.deleteTask(id);

        assertThat(taskRepository.findById(id)).isEmpty();
    }
}
