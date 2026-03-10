import { useContext } from 'react';
import { Link } from 'react-router-dom';


function Header() {



  return (
    <header className="header">
          <h1 className="header_title">User Atlas</h1>
          <p className="header_subtitle">Каталог пользователей</p>
        <nav className="header_nav">
          <Link to="/">Пользователи</Link>
          <Link to="/favorites" >Избранные</Link>
        </nav>
    </header>
  );
}

export default Header;
