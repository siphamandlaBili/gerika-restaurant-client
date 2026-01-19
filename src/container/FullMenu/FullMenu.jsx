import React from 'react';

import { SubHeading, MenuItem } from '../../components';
import { data, images } from '../../constants';
import './FullMenu.css';

const FullMenu = () => (
  <div className="app__fullMenu flex__center section__padding" id="full-menu">
    <div className="app__fullMenu-title">
      <SubHeading title="Complete dining experience" />
      <h1 className="headtext__cormorant">Explore Our Menu</h1>
    </div>

    {/* Starters & Mains Section */}
    <div className="app__fullMenu-section">
      <div className="app__fullMenu-menu">
        <div className="app__fullMenu-menu_category flex__center">
          <p className="app__fullMenu-menu_heading">Starters</p>
          <div className="app__fullMenu_menu_items">
            {data.starters.map((starter, index) => (
              <MenuItem key={starter.title + index} title={starter.title} price={starter.price} tags={starter.tags} />
            ))}
          </div>
        </div>

        <div className="app__fullMenu-menu_img">
          <img src={images.menu} alt="menu__img" />
        </div>

        <div className="app__fullMenu-menu_category flex__center">
          <p className="app__fullMenu-menu_heading">Main Courses</p>
          <div className="app__fullMenu_menu_items">
            {data.mains.map((main, index) => (
              <MenuItem key={main.title + index} title={main.title} price={main.price} tags={main.tags} />
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Steaks & Desserts Section */}
    <div className="app__fullMenu-section">
      <div className="app__fullMenu-menu">
        <div className="app__fullMenu-menu_category flex__center">
          <p className="app__fullMenu-menu_heading">Premium Steaks</p>
          <div className="app__fullMenu_menu_items">
            {data.steaks.map((steak, index) => (
              <MenuItem key={steak.title + index} title={steak.title} price={steak.price} tags={steak.tags} />
            ))}
          </div>
        </div>

        <div className="app__fullMenu-menu_img">
          <img src={images.steak} alt="steak__img" />
        </div>

        <div className="app__fullMenu-menu_category flex__center">
          <p className="app__fullMenu-menu_heading">Desserts</p>
          <div className="app__fullMenu_menu_items">
            {data.desserts.map((dessert, index) => (
              <MenuItem key={dessert.title + index} title={dessert.title} price={dessert.price} tags={dessert.tags} />
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Beverages Section */}
    <div className="app__fullMenu-section">
      <div className="app__fullMenu-menu">
        <div className="app__fullMenu-menu_category flex__center">
          <p className="app__fullMenu-menu_heading">Wine & Beer</p>
          <div className="app__fullMenu_menu_items">
            {data.wines.map((wine, index) => (
              <MenuItem key={wine.title + index} title={wine.title} price={wine.price} tags={wine.tags} />
            ))}
          </div>
        </div>

        <div className="app__fullMenu-menu_img">
          <img src={images.menu} alt="menu__img" />
        </div>

        <div className="app__fullMenu-menu_category flex__center">
          <p className="app__fullMenu-menu_heading">Cocktails</p>
          <div className="app__fullMenu_menu_items">
            {data.cocktails.map((cocktail, index) => (
              <MenuItem key={cocktail.title + index} title={cocktail.title} price={cocktail.price} tags={cocktail.tags} />
            ))}
          </div>
        </div>
      </div>
    </div>

    <div style={{ marginTop: 30 }}>
      <button type="button" className="custom__button">Make Reservation</button>
    </div>
  </div>
);

export default FullMenu;