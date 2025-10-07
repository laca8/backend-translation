import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv'
import i18next from './config/i18n';

dotenv.config();
//config lang

const app: Application = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());
app.use(cors());

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



//route
app.get('/', async (req, res) => {
    const lang = typeof req.query.lang === 'string' ? req.query.lang : 'ar';
    const message = i18next.t('welcome', { lng: lang, name: 'أحمد' });
    res.status(200).json({
        status: 'Success',
        message,
    })
})

// Initialize database and start server
const startServer = async () => {
    try {


        app.listen(PORT, () => {
            console.log(`🚀 Server is running on port ${PORT}`);

        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
};
// Handle unhandled promise rejections
process.on('unhandledRejection', (reason: unknown, promise: Promise<any>) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error: Error) => {
    console.error('Uncaught Exception thrown:', error);
    process.exit(1);
});
startServer();