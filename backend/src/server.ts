import {app} from "./app.js";

const PORT = process.env.PORT_NUMBER || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});



