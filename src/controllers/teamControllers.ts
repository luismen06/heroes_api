import {Request, Response} from 'express';
import {Team, teamSchema} from '../schemas/teamSchema'
import { pool } from '../db';


export const createTeam = async(req: Request, res: Response)=>{

    const result = teamSchema.safeParse(req.body);

    if(!result.success){
        return res.status(400).json({error: 'los campos no corresponden a su tipo de dato. ¡Verifique!'})
    }

    


    try{
      const team = await pool.query('INSERT INTO teams (name) VALUES ($1) RETURNING * ', [result.data.name]);

      if(!team.rows[0]){
        return res.status(400).json({error: 'error al intentar crear el equipo, verifique los campos'})
      }

      res.status(200).json({
        message: `¡Equipo ${result.data.name} ha sido creado exitosamente!`,
        data: team.rows[0]
    })
    }catch(err){
        console.error(err);
        res.status(500).json({error: err})
    }
  
}

export const getTeams = async(req: Request, res: Response) =>{

    try{
    const team = await pool.query('SELECT * FROM teams;');

    res.status(200).json({
      message: 'Tabla de teams obtenida exitosamente',
      data: team.rows
    })
    }catch(err){
        console.error(err);
        res.status(500).json({error: err})
    }
}

export const getTeamById = async(req: Request, res:Response) =>{
  const id = req.params.id;
  
  try{

    const team = await pool.query('SELECT * FROM teams WHERE id = $1;', [id]);

    const teamMembers = await pool.query('SELECT * FROM heroes WHERE team_id = $1', [id])

    if(!team.rows[0]){
      return res.status(400).json({error: 'El equipo seleccionado no exsite'})
    }

    res.status(200).json({
      message: '¡Equipos obtenidos exitosamente!',
      data: {
        teamData: team.rows,
        teamMembersData: teamMembers.rows
      }
    })

  }catch(err: any){
        console.error(err);
        if(err.code == '23503'){
            return res.status(400).json({error:"el equipo seleccionado no existe"})
        }
        res.status(500).json({error: err.detail})
    }

}

export const deleteTeam = async(req: Request, res: Response) =>{
  const id = Number(req.params.id);

  try{
    const team = await pool.query('DELETE FROM teams WHERE id = $1 RETURNING *;', [id]);

    res.status(200).json({
      message: 'Equipo borrado exitosamente',
      data: team.rows[0]
    })
    }catch(err: any){
        console.error(err);
        if(err.code == '23503'){
            return res.status(400).json({error:"el equipo seleccionado no existe"})
        }
        res.status(500).json({error: err.detail})
    }
  
}