let tasks = [
  { id: 1, title: 'Học Node.js', completed: false },
  { id: 2, title: 'Làm bài tập', completed: true }
];

const getAllTasks = (req, res) => {
  res.status(200).json({ success: true, data: tasks });
};

const createTask = (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ success: false, message: 'Title is required' });
  }
  const newTask = { id: tasks.length + 1, title, completed: false };
  tasks.push(newTask);
  res.status(201).json({ success: true, data: newTask });
};

const updateTask = (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).json({ success: false, message: `No task with id ${req.params.id}` });
  }
  const { title, completed } = req.body;
  if (title) task.title = title;
  if (completed !== undefined) task.completed = completed;
  res.status(200).json({ success: true, data: task });
};

const deleteTask = (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (taskIndex === -1) {
    return res.status(404).json({ success: false, message: `Khong co task voi id ${req.params.id}` });
  }
  tasks.splice(taskIndex, 1);
  res.status(200).json({ success: true, message: 'Xoa thanh cong' });
};

module.exports = { getAllTasks, createTask, updateTask, deleteTask };