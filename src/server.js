import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/db.js';

dotenv.config();

const PORT =  process.env.PORT || 4000;

(async () => {
    try {
        await connectDB(process.env.MONGODB_URI);
        app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
    } catch (error) {
        console.error('Error al iniciar el servidor: ', error.message);
        process.exit(1);
    }
})();