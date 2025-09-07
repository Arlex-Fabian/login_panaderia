import mongoose from "mongoose";

export async function connectDB(uri) {
    try {
     await mongoose.connect(uri);
     console.log('Conectado a mongoDB');   
    } catch (error) {
        console.error('Error de conexion a MongoDB:', error.message);
        throw error;
    }
    
}