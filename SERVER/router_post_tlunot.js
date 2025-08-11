import express from 'express'
import { createTluna } from '../DB/functionCreate.js'

const Router1 = express.Router()


Router1.post('/tluna', async (req,res)=>{
    try{
        const {category,description} = req.body
        const tluna = {category,description}
        await createTluna(tluna)
        res.status(201).send('Tluna Posted successfully !')
        
    }catch (err){
        res.status(400).send('Your Post failed  !')

    }
})


export default Router1 