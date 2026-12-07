import React from 'react';
import{useTranslation} from "react-i18next";



function Card () {
 const {t} = useTranslation();
  return (
    <div>
      <h2>{t('title')}</h2>
      <p>{t('text')}</p>
      <button>{t('btn')}</button>
    </div>
  )

  
}

export default Card