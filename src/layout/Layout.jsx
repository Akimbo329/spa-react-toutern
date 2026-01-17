import React from 'react'
import { Link } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
      <Link to={'/'}>Главная страница</Link> | {''}
      <Link to={'/about'}>О нас</Link> | {''}
      <Link to={'contacts'}>Контакты</Link> | {''}
      
    </div>
  )
}

export default Layout
