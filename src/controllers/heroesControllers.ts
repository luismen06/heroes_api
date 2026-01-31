import { Request, Response } from 'express';
import { heroSchema } from '../schemas/heroSchema';
import { pool } from '../db';


export const getHeroes = async(req: Request, res: Response) => {

    try{
      const heroesData =  await pool.query('SELECT h.id, h.name, h.power, t.name as team_name FROM heroes h LEFT JOIN teams t ON h.team_id = t.id ;');
      res.json({
        data: heroesData.rows
    });
    }catch(err){
       console.error(err);
       res.status(500).json({error: err})
    }
    
};

export const getHeroById = async(req: Request, res: Response) => {
    const { id } = req.params;

    try{
      const heroById = await pool.query('SELECT * FROM heroes WHERE id = $1', [id]);

      if(!heroById.rows[0]){
        return res.status(404).json({error: `error, heroe con id ${id} no existe`})
      }
      res.status(200).json({message: 'heroe obtenido exitosamente', data: heroById.rows[0]});
    }catch(err){
        console.error(err);
        res.status(500).json({error: err})
    }

};

export const createHero = async(req: Request, res: Response) => {
    // Aquí iría la lógica para guardar en BD
    console.log(req.body); 

    //validación de datos de entrada
    const result = heroSchema.safeParse(req.body);

    if(!result.success){
        return res.status(422).json(result.error.format())
        
    }

    try{

        //agregar en base de datos
        const respuestaDb = await pool.query(`INSERT INTO heroes (name, power, team_id) VALUES ($1, $2, $3) RETURNING * ;`, [result.data.name, result.data.power, result.data.team_id])
    
        //mensaje para servidor
        res.status(201).json({
            message: 'Héroe registrado exitosamente',
            hero: respuestaDb.rows[0]
        });
    }catch(err: any){
        console.error(err);
        if(err.code == '23503'){
            return res.status(400).json({error:"el equipo seleccionado no existe"})
        }
        res.status(500).json({error: err.detail})
    }
   
};

export const deleteHeroById = async(req: Request, res: Response) => {

    const id = Number(req.params.id);
    try{
      const hero = await pool.query('DELETE FROM heroes WHERE id = $1 RETURNING *;', [id]);

      if(!hero.rows[0]){
        return res.status(404).json({error: `Heroe con id:${id} no existe`})
      }
      
      res.status(200).json({
      message: `heroe con el ID ${id} borrado exitosamente!`,
      data: hero.rows[0]
    })

    }catch(err){
      console.error(err);
      res.status(500).json({error: err})
    }
    
}

export const updateHeroById = async(req: Request, res: Response) => {
    const id = Number(req.params.id); // Guardamos el ID en una variable para no repetirlo

    const result = heroSchema.partial().safeParse(req.body);

    if(!result.success){
        return res.status(404).json({error: result.error});
    }

    try{

        // Preparamos los arrays
    const updates: string[] = [];
    const values: any[] = [id]; // El ID ya ocupa la posición $1
    let paramIndex = 2;         // Así que el siguiente será $2

    Object.entries(result.data).forEach(([key, value]) => { 
        // 1. Agrega el string "key = $paramIndex" al array updates
        key = `${key} = $${paramIndex}`;
        updates.push(key)
        // 2. Agrega el value al array values
        
        values.push(value)
        paramIndex++; // Preparamos el número para la siguiente vuelta
    });

    const setClause = updates.join(', ');

    const hero = await pool.query(`UPDATE heroes SET ${setClause} WHERE id = $1 RETURNING *;`, values);

        if(!hero?.rows[0]){
            return res.status(404).json({error: `el heroe con el id ${id} no existe!`})
        }

        res.status(200).json({
            message: `nombre de heroe con id ${hero?.rows[0].id} actualizado a ${hero?.rows[0].name} exitosamente`,
            data: hero?.rows[0]
        })

    }catch(err){
        console.error(err);
        res.status(500).json({error: err})
    }



    
}

export const searchHero = async(req: Request, res: Response)=>{
    try{
      const hero = await pool.query('SELECT * FROM heroes WHERE name = $1;', [req.query.name])
    res.status(200).json({data: hero.rows[0]}) 
    }catch(err){
        console.error(err);
        res.status(500).json({error: err})
    }
    
}