import i18next from 'i18next';
import Backend from 'i18next-fs-backend';
import path from 'path';

const initI18next = async () => {
    await i18next.use(Backend).init({
        fallbackLng: 'en',
        lng: 'ar', //default lang
        preload: ['ar', 'en'], // Preload languages
        backend: {
            loadPath: path.join(process.cwd(), 'src', 'locales', '{{lng}}', 'translation.json'),
        },
        interpolation: {
            escapeValue: false,
        },
    });
};

// Initialize before using
initI18next().catch(console.error);

export default i18next;