import React, { useState, useEffect } from 'react';
import './App.css';

const menuData = {
  breakfast: {
    title: "Morning Delights",
    subtitle: "Start your day with our exquisite breakfast selection",
    categories: [
      {
        title: "Sunrise Classics",
        items: [
          { name: "Sunrise Breakfast", description: "Perfectly cooked sunny side eggs on artisan crusty toast, served with your choice of premium coffee, English breakfast tea, or rich hot chocolate", price: "₦20,500" }
        ]
      },
      {
        title: "Artisan Omelets",
        items: [
          { name: "Garden Vegetable Omelet", description: "Farm-fresh vegetables folded into fluffy, organic eggs", price: "₦10,000" },
          { name: "Traditional Spanish Omelet", description: "Authentic style with golden potatoes and caramelized onions", price: "₦15,000" },
          { name: "English Scrambled Eggs", description: "Creamy, perfectly scrambled eggs on toasted artisan bread", price: "₦8,500" }
        ]
      },
      {
        title: "Nigerian Heritage",
        items: [
          { name: "Fried Yam & Egg Sauce", description: "Golden fried yam paired with our signature spiced egg sauce", price: "₦6,500" },
          { name: "Bread & Akara with Pap", description: "Freshly made akara with silky smooth pap and warm bread", price: "₦4,500" }
        ]
      },
      {
        title: "Continental Selection",
        items: [
          { name: "Full English Breakfast", description: "Complete morning feast: fresh juice, buttered toast, eggs your way, crispy bacon, premium sausages, baked beans, and grilled mushrooms", price: "₦20,000.00" },
          { name: "Signature Pancakes", description: "Our famous fluffy pancakes with pure maple syrup and butter", price: "₦8,000" },
          { name: "Classic Buttermilk Pancakes", description: "Traditional American-style pancakes, light and airy", price: "₦6,000" }
        ]
      }
    ]
  },
  mains: {
    title: "Culinary Excellence",
    subtitle: "Exceptional dishes crafted with passion and precision",
    categories: [
      {
        title: "Appetizers & Starters",
        items: [
          { name: "Affron Risotto Balls", description: "Crispy golden risotto balls with saffron and herbs", price: "₦10,500" },
          { name: "Seafood Salad", description: "Fresh mixed seafood with crisp vegetables and citrus dressing", price: "₦15,000" }
        ]
      },
      {
        title: "Fresh Salads",
        items: [
          { name: "Greek Salad", description: "Ripe tomatoes, cucumbers, olives, and feta cheese drizzled with extra-virgin olive oil.", price: "₦10,500" },
          { name: "Coleslaw Salad", description: "Shredded cabbage and carrot tossed in a creamy, tangy mayonnaise dressing.", price: "₦8,500" },
          { name: "Caesar Salad", description: "Crisp romaine lettuce, grilled chicken, Parmesan shavings, croutons, and classic Caesar dressing.", price: "₦7,500" }
        ]
      },
      {
        title: "Seafood Specialties",
        items: [
          { name: "Catfish (Sauced/Fried/Boiled)", description: "Fresh catfish prepared your preferred way", price: "10,000" },
          { name: "Croaker Fish", description: "Premium croaker fish, expertly prepared", price: "₦15,000" },
          { name: "Seafood Pasta", description: "Al dente pasta with mixed seafood in rich sauce", price: "₦20,000" },
          { name: "Prawns", description: "Jumbo prawns grilled or sautéed to perfection", price: "₦18,000" }
        ]
      },
      {
        title: "Rice & Grains",
        items: [
          { name: "Chinese Rice", description: "Asian-style fried rice with special seasonings", price: "₦10,000" },
          {name: "White Rice and Banga Stew", description: "Perfectly steamed white rice and Banga Stew", price: "₦8,000" },
          { name: "Garnished Jollof Rice", description: "Nigeria's famous spiced rice dish", price: "₦7,000" },
          { name: "Fried Rice", description: "Colorful fried rice with mixed vegetables", price: "₦6,500" }
        ]
      }
    ]
  },
  soups: {
    title: "Traditional Soups",
    subtitle: "Authentic Nigerian soups prepared with time-honored recipes",
    categories: [
      {
        title: "Premium Soups",
        items: [
          { name: "Efikang Ikong Soup", description: "Rich vegetable soup with assorted meat and traditional spices", price: "₦6,000" },
          { name: "Afang Soup", description: "Traditional Efik delicacy with waterleaf and palm nut extract", price: "₦6,000" },
          { name: "Egusi Soup", description: "Classic melon seed soup with leafy vegetables and protein", price: "₦6,000" },
          { name: "Banga (Ofe Akwu) Soup", description: "Banga soup is a delicious soup made from palm nut fruit, an assortment of spices, and a variety of meat and fish", price: "₦6,000" },
          { name: "Oha Soup", description: "Eastern Nigerian specialty with oha leaves and cocoyam paste", price: "₦6,000" },
          { name: "Seafood Okra Soup", description: "Fresh okra soup loaded with assorted seafood", price: "₦9,000" }
       
        ]
      },
      {
        title: "Swallow Selection",
        items: [
          { name: "Eba", description: "Smooth cassava flour swallow", price: "₦1,000" },
          { name: "Amala", description: "Traditional yam flour swallow", price: "₦1,000" },
          { name: "Semolina", description: "Refined wheat swallow", price: "₦1,000" },
          { name: "Pounded Yam", description: "Traditional pounded yam", price: "₦1,500" }
        ]
      },
    ]
  },
  platters: {
    title: "Signature Platters",
    subtitle: "Curated selections perfect for sharing and special occasions",
    categories: [
      {
        title: "Premium Sharing Platters",
        items: [
          { name: "Family Food Platter", description: "Generous family-sized platter with a variety of our signature dishes, perfect for 4-6 people", price: "₦75,000" },
          { name: "Executive Family Food Platter", description: "Premium family feast featuring our finest dishes and specialties, serves 8-10 people", price: "₦150,000" }
        ],
        highlight: true
      },
      {
        title: "Artisan Sandwiches",
        items: [
          { name: "Club Sandwich", description: "Triple-layered masterpiece with turkey, crispy bacon, fresh lettuce, and ripe tomatoes", price: "₦15,000" }
        ]
      }
    ]
  },
  beverages: {
    title: "Premium Beverages",
    subtitle: "Carefully curated selection of drinks to complement your dining experience",
    categories: [
      {
        title: "Water & Soft Drinks",
        items: [
          { name: "Water (75cl)", description: "Premium bottled water, large size", price: "₦1,000" },
          { name: "Water (50cl)", description: "Premium bottled water, regular size", price: "₦600" },
          { name: "Coca Cola (Plastic)", description: "Classic Coca-Cola in plastic bottle", price: "₦900" },
          { name: "Coca Cola (Bottle)", description: "Classic Coca-Cola in glass bottle", price: "₦600" },
          { name: "Fanta (Plastic)", description: "Orange Fanta in plastic bottle", price: "₦900" },
          { name: "Fanta (Bottle)", description: "Orange Fanta in glass bottle", price: "₦600" },
          { name: "Sprite (Plastic)", description: "Lemon-lime Sprite in plastic bottle", price: "₦900" },
          { name: "Malt (Can)", description: "Non-alcoholic malt beverage, rich and malty", price: "₦1,200" },
          { name: "Malt (Bottle)", description: "Non-alcoholic malt beverage, rich and malty in glass bottle", price: "₦1,000" },
          { name: "Chivita", description: "Blended fruit juice packed with natural flavors.", price: "₦3,000" },
          { name: "Chi-Exotic", description: "Tropical fruit-nectar blend for a guilt-free refreshment.", price: "₦3,000" },
          { name: "5-Alive", description: "Tropical fruit juice mix bursting with vitamins.", price: "₦2,200" },
          { name: "Hollandia", description: "Creamy fermented milk drink with a hint of sweetness.", price: "₦3,200" },
          { name: "Vita Milk", description: "Soy-based, lactose-free, high-protein beverage ideal for vegans.", price: "₦2,500" },
          { name: "Fayrouz (Bottle)", description: "Dairy-based malt drink, smooth and satisfying.", price: "₦800" },
          
        ]
      },
      {
        title: "Beers & Lagers",
        items: [
          { name: "Star Radler", description: "Refreshing beer with citrus flavor", price: "₦2,500" },
          { name: "Flying Fish", description: "Premium lager with smooth taste", price: "₦1,500" },
          { name: "Heineken", description: "Premium Dutch lager beer", price: "₦2,500" },
          { name: "33' Beer", description: "Premium lager brewed with sorghum & malted barley.", price: "₦1,500" },
          { name: "Desperados", description: "Tequila-flavored beer", price: "₦2,000" },
          { name: "Big Stout", description: "Full-bodied stout with creamy head.", price: "₦3,000" },
          { name: "Double Black", description: "Rich, smoky Scotch whisky for a sophisticated sip.", price: "₦2,000" },
          { name: "Medium Stout", description: "Rich, dark beer in a smaller pour.", price: "₦2,500" },
          { name: "Origin Bitters", description: "Herbal bitters with a complex, aromatic profile.", price: "₦2,500" },
          { name: "Trophy Stout", description: "Classic stout with roasted malt flavors.", price: "₦2,000" },
          { name: "Smirnoff Ice", description: "Vodka-based, citrus-flavored malt beverage.", price: "₦1,500" },
          { name: "Big Williams", description: "Williams Dark Ale in a larger bottle.", price: "₦2,000" },
          { name: "Legend", description: "Premium, full-brewed stout with a unique bitter-smooth profile.", price: "₦3,000" },
          { name: "Small Williams", description: "Dark ale in a smaller 330 ml pour.", price: "₦1,500" },
          { name: "Small Legend", description: "Light, easy-drinking version of the Legend stout.", price: "₦2,000" },
          { name: "Heineken", description: "International lager with balanced bitterness.", price: "₦2,500" },
          { name: "Hero", description: "Crisp lager made for everyday enjoyment.", price: "₦1,500" },
          { name: "Goldberg", description: "Smooth lager with subtle malt sweetness.", price: "₦1,500" },
          { name: "Tiger", description: "Asian lager known for its crisp, refreshing taste.", price: "₦1,200" }
        ]
      }
    ]
  },
  cocktails: {
    title: "The Wine Bar",
    subtitle: "Premium wine selection curated by our sommelier",
    categories: [
      {
        title: "Red Wines",
        items: [
          { name: "Carlo Rossi California Red (75cl)", description: "Classic California red wine with rich, fruity flavors", price: "₦20,000" },
          { name: "Toma Bodegas Loazano Fruity Red Wine (75cl)", description: "Spanish red wine with vibrant fruit notes", price: "₦15,500" },
          { name: "Caravaggio Lambrusco di Sorbara Secco", description: "Italian dry sparkling red wine", price: "₦50,000" },
          { name: "Vallarcal Donana Torre del Loro Costa de La Luz Tinto", description: "Spanish coastal red wine with earthy undertones", price: "₦65,000" },
          { name: "Donelli 1915 Lambrusco Dell'emellia", description: "Traditional Italian red wine from Emilia region", price: "₦20,000" },
          { name: "Eva Sparkling Red Wine (75cl)", description: "Effervescent red wine with lively bubbles", price: "₦10,000" },
          { name: "Roixela Red Wine (75cl)", description: "Medium-bodied red wine with smooth finish", price: "₦12,500" },
          { name: "Four Cousins", description: "South African red blend with bold character", price: "₦8,500" },
          { name: "Chateanueuf Du Ppa - La Fiole Du Pape (75cl)", description: "Premium French red wine from Rhône Valley", price: "₦300,000" }
        ]
      },
      {
        title: "White & Sparkling Wines",
        items: [
          { name: "Borgo Dei Vigneti", description: "Italian white wine with crisp, clean finish", price: "₦30,200" },
          { name: "Lambrusco Bianco - Ca De'Medici dell'Emilia Amabile", description: "Sweet Italian white sparkling wine", price: "₦35,500" },
          { name: "Moscato Vino Spumante Dolce", description: "Sweet Italian sparkling wine with floral notes", price: "₦40,500" },
          { name: "Giacobazzi Lambrusco Emilia", description: "Traditional Italian sparkling wine", price: "₦25,500" },
          { name: "Vino Spumante Bianco Gran Dessert Dolce Etichetta Bianca", description: "Sweet white sparkling dessert wine", price: "₦20,500" },
          { name: "Hacienda Villarta - Sparkling Wine", description: "Spanish sparkling wine with elegant bubbles", price: "₦15,500" },
          { name: "Trebbiano Rubicone", description: "Italian white wine with light, refreshing taste", price: "₦20,500" }
        ]
      },
      {
        title: "Liqueurs & Spirits",
        items: [
          { name: "Bols Triple Sec Liqueur (70cl)", description: "Premium orange liqueur for cocktails", price: "₦12,000" },
          { name: "Radico Morpheus Aged Premium Brandy (70cl)", description: "Aged brandy with smooth, complex flavors", price: "₦18,500" }
        ]
      }
    ]
  }
};

function App() {
  const [activeSection, setActiveSection] = useState('breakfast');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.pageYOffset > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showSection = (sectionId) => {
    setActiveSection(sectionId);
    document.querySelector('.menu-navigation').scrollIntoView({ behavior: 'smooth' });
  };

  const Logo = () => (
    <img src="/pprh logo.jpg" alt="PPRH Restaurant & Bar Logo" className="logo-svg" />
  );

  return (
    <div className="menu-wrapper">
      <div className="container">
        <header className="header">
          <div className="logo-container">
            <div className="logo-placeholder">
              <Logo />
            </div>
          </div>
          <h1 className="restaurant-name">PAPAYA</h1>
          <p className="tagline">Restaurant & Bar</p>
        </header>

        <nav className="menu-navigation">
          <div className={`nav-item ${activeSection === 'breakfast' ? 'active' : ''}`} onClick={() => showSection('breakfast')}>Breakfast</div>
          <div className={`nav-item ${activeSection === 'mains' ? 'active' : ''}`} onClick={() => showSection('mains')}>Lunch & Dinner</div>
          <div className={`nav-item ${activeSection === 'soups' ? 'active' : ''}`} onClick={() => showSection('soups')}>Soups & Swallow</div>
          <div className={`nav-item ${activeSection === 'platters' ? 'active' : ''}`} onClick={() => showSection('platters')}>Platters</div>
          <div className={`nav-item ${activeSection === 'beverages' ? 'active' : ''}`} onClick={() => showSection('beverages')}>Beverages</div>
          <div className={`nav-item ${activeSection === 'cocktails' ? 'active' : ''}`} onClick={() => showSection('cocktails')}>Wine</div>
        </nav>

        <section className="menu-section">
          <div className="section-header">
            <h2 className="section-title">{menuData[activeSection].title}</h2>
            <p className="section-subtitle">{menuData[activeSection].subtitle}</p>
          </div>

          <div className="menu-grid">
            {menuData[activeSection].categories.map((category, index) => (
              <div key={index} className={`menu-category ${category.highlight ? 'platter-highlight' : ''}`}>
                <h3 className="category-title">{category.title}</h3>
                <div className={category.highlight ? 'platter-grid' : ''}>
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="menu-item">
                      <div className="item-content">
                        <div className="item-name">{item.name}</div>
                        <div className="item-description">{item.description}</div>
                      </div>
                      <div className="item-price">{item.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer">
          <p className="footer-text">All prices are in <span className="footer-highlight">Nigerian Naira (₦)</span></p>
          <p className="footer-text"><em>Thank you for choosing PAPAYA Restaurant & Bar for your dining experience</em></p>
        </footer>
      </div>

      <a href="tel:+2341234567890" className="call-to-order">
        <svg viewBox="0 0 24 24">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
      </a>

      <div className={`back-to-top ${showBackToTop ? 'visible' : ''}`} onClick={scrollToTop}>
        <svg viewBox="0 0 24 24">
          <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>
        </svg>
      </div>
    </div>
  );
}

export default App;