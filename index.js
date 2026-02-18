const express = require("express");

const app = express();

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`)
});
app.get('/', (reo, res) => {
   res.send('Aasha .. Backend is running');
})