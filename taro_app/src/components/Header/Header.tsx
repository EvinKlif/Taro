import React from "react";
import "./Header.css";
// Импортируйте логотип, если он лежит в src/assets, например:
import logo from '/image/aStar.png'; 

const Header: React.FC = () => {
  return (
    <div className="header-wrapper">
      <header className="header">
        <div className="logo">
          {/* Замените src на путь к вашему логотипу */}
          <img 
            src={logo} 
            alt="Taro Mystery Logo" 
            className="logo-image" 
          />
        </div>

        <nav className="nav">
          <a href="#about" className="nav-link">О проекте</a>
          <a href="#news" className="nav-link">Новости</a>
          <a href="#contacts" className="nav-link">Контакты</a>
        </nav>

        {/* Пустой блок для баланса flex-контейнера */}
        <div style={{ width: 150 }} />
      </header>
    </div>
  );
};

export default Header;