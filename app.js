const express = require('express');
const app = express();

app.use(express.json());
app.use('/api/tasks', require('./routes/tasks'));

const port = 3000;
app.listen(port, () => {
  console.log(`Server chay tren cong ${port}`);
});