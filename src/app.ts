import express, { NextFunction, Request, Response } from 'express';
import heroesRouter from './routes/heroes.routes';
import teamsRouter from './routes/teams.routers'




const app = express();

//leer todo lo que pase por la base de datos todos los metodos y las urls (este codigo siempre va justo despues de crear al app y antes de las peticiones)
app.use((req: Request, res: Response, next: NextFunction)=>{
    console.log(`${req.method} ${req.url}`);

    next();
})

app.use(express.json());
//Oye, cuando alguien pida algo que empiece por /heroes, pásale el trabajo al heroesRouter
app.use('/heroes', heroesRouter);
//Oye, cuando alguien pida algo que empiece por /teams, pásale el trabajo al heroesRouter
app.use('/teams', teamsRouter);


const port = process.env.PORT || 3000;


app.listen(port, ()=>{
    console.log(`servidor corriendo en  el puerto http//localhost:${port}`)
});

