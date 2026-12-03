const express = require('express');
const app = express();
app.use(express.static('.'));
const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log('Running'));
