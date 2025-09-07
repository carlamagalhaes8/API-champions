import express, {Request, Response, json} from 'express';

const app = express();
const port = process.env.PORT;

app.use(json());

app.get('/', (req: Request, res: Response) => {
    res.status(200).json('Hello, World!');
});

app.listen(port, () =>{
    console.log(`Server is running on port ${port}`);
});