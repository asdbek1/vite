import React from 'react'
import i18n from './i18n'
import Card from './components/Card'
const App = () => {
    const changeLanguage = (lang) => {
        i18n.changeLanguage(lang)
    }
  return (
    <div>
        <div>
        <button onClick={() => changeLanguage("uz")}>UZ</button>
        <button onClick={() => changeLanguage("ru")}>RU</button>
        <button onClick={() => changeLanguage("en")}>EN</button>
        </div>
        <Card/>
    </div>
  )
}

export default App;