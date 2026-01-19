import React from 'react';
import { useHistory } from 'react-router-dom';

import { SubHeading } from '../../components';
import { images } from '../../constants';
import './Header.css';

const Header = () => {
  const history = useHistory();
  
  return (
    <div className="app__header app__wrapper section__padding" id="home">
      <div className="app__wrapper_info">
        <SubHeading title="Discover authentic South African flavours" />
        <h1 className="app__header-h1">The Heart of Cape Cuisine</h1>
        <p className="p__opensans" style={{ margin: '2rem 0' }}>Experience the rich culinary heritage of South Africa, where traditional flavours meet contemporary excellence. From the vineyards of Stellenbosch to the spices of Cape Malay cuisine.</p>
        <button type="button" className="custom__button" onClick={() => history.push('/menu')}>Explore Menu</button>
      </div>

      <div className="app__wrapper_img">
        <img src={images.welcome} alt="header_img" />
      </div>
    </div>
  );
};

export default Header;
