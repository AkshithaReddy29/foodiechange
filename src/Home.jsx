import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  const popularFoods = [
    {
      name: "Chicken Biryani",
      category: "Non-Veg",
      price: "₹220",
      rating: "4.8 ⭐",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600"
    },
    {
      name: "Veg Biryani",
      category: "Veg",
      price: "₹160",
      rating: "4.6 ⭐",
      image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600"
    },
    {
      name: "Pizza",
      category: "Veg",
      price: "₹199",
      rating: "4.7 ⭐",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },
    {
      name: "Grilled Chicken",
      category: "Non-Veg",
      price: "₹249",
      rating: "4.9 ⭐",
      image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600"
    }
  ];

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="food-hero">
        <div className="hero-content">
          <span className="hero-label">WELCOME TO FOODIECHANGE</span>

          <h1>
            Delicious Food,<br />
            Delivered With <span>Love.</span>
          </h1>

          <p>
            Discover delicious meals, explore your favourite dishes
            and enjoy amazing food delivered to your doorstep.
          </p>

          <Link to="/veg" className="hero-button">
            Explore Menu →
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Delicious food served on a table"
          />
        </div>
      </section>

      {/* FOOD CATEGORIES */}
      <section className="food-categories">
        <div className="section-heading">
          <span>EXPLORE MENU</span>
          <h2>What Are You Craving Today?</h2>
          <p>Choose your favourite food category.</p>
        </div>

        <div className="category-container">

          <Link to="/veg" className="category-card veg-category">
            <div className="category-icon">🥗</div>
            <h3>Vegetarian</h3>
            <p>Fresh and delicious vegetarian dishes.</p>
            <span>Explore Veg →</span>
          </Link>

          <Link to="/nonveg" className="category-card nonveg-category">
            <div className="category-icon">🍗</div>
            <h3>Non-Vegetarian</h3>
            <p>Enjoy delicious chicken, fish and more.</p>
            <span>Explore Non-Veg →</span>
          </Link>

        </div>
      </section>

      {/* POPULAR FOOD */}
      <section className="popular-food">
        <div className="section-heading">
          <span>OUR SPECIALITIES</span>
          <h2>Popular Dishes</h2>
          <p>Discover some of our favourite dishes.</p>
        </div>

        <div className="food-grid">
          {popularFoods.map((food, index) => (
            <div className="home-food-card" key={index}>

              <div className="food-image">
                <img src={food.image} alt={food.name} />
                <span className="food-rating">{food.rating}</span>
              </div>

              <div className="food-details">
                <span className="food-category">{food.category}</span>
                <h3>{food.name}</h3>

                <div className="food-bottom">
                  <h4>{food.price}</h4>

                  <Link
                    to={food.category === "Veg" ? "/veg" : "/nonveg"}
                    className="view-food-button"
                  >
                    View Menu
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* SPECIAL OFFER */}
      <section className="food-offer">
        <div>
          <span> SPECIAL OFFER </span>
          <h2>Good Food Makes Every Moment Special!</h2>
          <p>Explore our menu and find your next favourite meal.</p>
          <Link to="/nonveg" className="offer-button">
            Order Your Favourite
          </Link>
        </div>
        <div className="offer-emoji">🍕</div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <h2>🍽️ FoodieHub</h2>
        <p>Fresh Food, Happy Life ❤️</p>
        <p>© 2026 FoodieHub. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
