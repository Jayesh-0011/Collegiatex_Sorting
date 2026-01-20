import express from "express";
import cors from "cors";


const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const { default: data } = await import('./data.json', { with: { type: 'json' } });



app.get("/data", (req, res) => {
  console.log('heelo')
  const sortedData = [...data].sort((a, b) => {
    const totalA = (a.Total_Points || []).reduce((sum, v) => sum + (v ?? 0), 0);
    const totalB = (b.Total_Points || []).reduce((sum, v) => sum + (v ?? 0), 0);
    return totalB - totalA;
  });
  res.json(sortedData);
});




app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
