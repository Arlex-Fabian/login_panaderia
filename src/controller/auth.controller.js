import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import User from "../models/user.js";

export async function register(req, res){
    try {
        const { username, email, password } = req.body;

        const exists = await User.findOne({ email });
        if (exists) return res.status(409).json({ error: 'El email ya esta registrado'});

        const hash = await bcrypt.hash(password, 10);

        const user = await User.create({ username, email, password: hash });

        return res.status(201).json({ message: 'Usuario regsitrado existosamente', user });
    } catch (error){
        console.error('Error en el registro:', error.message);
        return res.status(500).json({ error: 'Error en el servidor' });
    }
    }


    export async function login(req, res){
        try{
            const { email, password } = req.body;

            const user = await User.findOne({ email });
            if(!user) return res.status(401).json({ error: 'Credenciales inválidas' });

            const ok = await bcrypt.compare(password, user.password);
            if (!ok) return res.status(401).json({ error: 'Credenciales inválidas' });

            const token = jwt.sign({ id: user._id }, process.env. JWT_SECRET, { expiresIn: '2h' });

            return res.json({ message: 'Autenticación exitosa', token });
        } catch (error){
            console.error('Error en el login:', error.message);
            return res.status(500).json({ error: 'Error en el servidor' });
        }
        }




    


