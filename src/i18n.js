import i18n from "i18next";
import { initReactI18next } from 'react-i18next';

const resources = {
    uz: {
        translation: {
            title: 'react dasturchi',
            description: 'react yordamida zamonaviy veb loyihalar yarataman',
            btn: 'Batafsil'
        }
    },
    ru: {
        translation: {
            title: 'React-разработчик',
            description: 'Я создаю современные веб-проекты, используя React.',
            btn: 'Подробнее'
        }
    },
    en: {
        translation: {
            title: 'React developer',
            description: 'I create modern web projects using React.',
            btn: 'More details'
        }
    }
}

i18n.use(initReactI18next).init({
    resources,
    lng: "uz",
    fallbackLng: "uz",
    interpolation: {
        escapeValue: false
    }
})

export default i18n;