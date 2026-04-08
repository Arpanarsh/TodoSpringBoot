INSERT INTO tasks (title, description, priority, status, due_date, created_at, updated_at)
VALUES
  ('Buy groceries', 'Milk, eggs, bread, and fruits', 'LOW', 'PENDING', DATEADD('DAY', 1, CURRENT_DATE), NOW(), NOW()),
  ('Finish Spring Boot project', 'Complete the todo app and push to GitHub', 'HIGH', 'PENDING', DATEADD('DAY', 3, CURRENT_DATE), NOW(), NOW()),
  ('Read Clean Code book', 'Read at least 2 chapters today', 'MEDIUM', 'COMPLETED', DATEADD('DAY', -1, CURRENT_DATE), NOW(), NOW()),
  ('Update resume', 'Add new Spring Boot project to resume', 'HIGH', 'PENDING', DATEADD('DAY', 2, CURRENT_DATE), NOW(), NOW()),
  ('Go for a run', '5km morning run', 'LOW', 'COMPLETED', CURRENT_DATE, NOW(), NOW());
