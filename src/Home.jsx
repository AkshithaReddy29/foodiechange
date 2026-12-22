
// Importing CSS file to apply styling to the Home page
import "./Home.css";

// Importing Link from React Router to navigate between pages without refreshing
import { Link } from "react-router-dom";

// Home component: Displays the main page of the FoodieChange website
function Home() {

  // Creating an array to store popular food details
  // Each object contains food name, category, price, rating and image URL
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

  // return() displays the Home page UI in the browser
  return (
    // Main container for the entire Home page
    <div className="home-page">

      {/* HERO SECTION */}
      {/* Main welcome section of the website */}
      <section className="food-hero">
        <div className="hero-content">

          {/* Displays the welcome message and website name */}
          <span className="hero-label">WELCOME TO FOODIECHANGE</span>

          {/* Main heading of the Home page */}
          {/* br is used to break the heading into multiple lines */}
          <h1>
            Delicious Food,<br />
            Delivered With <span>Love.</span>
          </h1>

          {/* Displays a short introduction about the website */}
          <p>
            Discover delicious meals, explore your favourite dishes
            and enjoy amazing food delivered to your doorstep.
          </p>

          {/* Link navigates the user to the Veg menu page */}
          {/* className applies button styling through CSS */}
          <Link to="/veg" className="hero-button">
            Explore Menu →
          </Link>
        </div>

        {/* Displays the main food image in the hero section */}
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Delicious food served on a table"
          />
        </div>
      </section>

      {/* FOOD CATEGORIES */}
      {/* Section displays the available food categories */}
      <section className="food-categories">
        <div className="section-heading">

          {/* Category section heading and description */}
          <span>EXPLORE MENU</span>
          <h2>What Are You Craving Today?</h2>
          <p>Choose your favourite food category.</p>
        </div>

        {/* Container holds the different food category cards */}
        <div className="category-container">

          {/* Vegetarian category card */}
          {/* Link navigates to the Veg page when clicked */}
          <Link to="/veg" className="category-card veg-category">

            {/* Displays an icon representing vegetarian food */}
            <div className="category-icon">🥗</div>

            {/* Displays category name and description */}
            <h3>Vegetarian</h3>
            <p>Fresh and delicious vegetarian dishes.</p>
            <span>Explore Veg →</span>
          </Link>

          {/* Non-Vegetarian category card */}
          {/* Link navigates to the Non-Veg page when clicked */}
          <Link to="/nonveg" className="category-card nonveg-category">

            {/* Displays an icon representing non-vegetarian food */}
            <div className="category-icon">🍗</div>

            {/* Displays category name and description */}
            <h3>Non-Vegetarian</h3>
            <p>Enjoy delicious chicken, fish and more.</p>
            <span>Explore Non-Veg →</span>
          </Link>

        </div>
      </section>

      {/* POPULAR FOOD */}
      {/* Displays a collection of popular food items */}
      <section className="popular-food">
        <div className="section-heading">

          {/* Heading and description of the popular food section */}
          <span>OUR SPECIALITIES</span>
          <h2>Popular Dishes</h2>
          <p>Discover some of our favourite dishes.</p>
        </div>

        {/* Container used to arrange popular food cards */}
        <div className="food-grid">

          {/* map() loops through the popularFoods array */}
          {/* Creates a separate card for each food item */}
          {/* index is used as the key to identify each card */}
          {popularFoods.map((food, index) => (
            <div className="home-food-card" key={index}>

              {/* Displays food image and rating */}
              <div className="food-image">

                {/* Displays the food image and its alternative text */}
                <img src={food.image} alt={food.name} />

                {/* Displays the food rating */}
                <span className="food-rating">{food.rating}</span>
              </div>

              {/* Displays food category, name and price */}
              <div className="food-details">

                {/* Displays whether the food is Veg or Non-Veg */}
                <span className="food-category">{food.category}</span>

                {/* Displays the food name */}
                <h3>{food.name}</h3>

                {/* Displays price and View Menu button */}
                <div className="food-bottom">

                  {/* Displays the food price */}
                  <h4>{food.price}</h4>

                  {/* Conditional navigation based on food category */}
                  {/* If category is Veg, navigates to Veg page */}
                  {/* Otherwise, navigates to Non-Veg page */}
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
      {/* Displays a promotional message to attract customers */}
      <section className="food-offer">
        <div>

          {/* Special offer heading and description */}
          <span> SPECIAL OFFER </span>
          <h2>Good Food Makes Every Moment Special!</h2>
          <p>Explore our menu and find your next favourite meal.</p>

          {/* Navigates to the Non-Veg page when clicked */}
          <Link to="/nonveg" className="offer-button">
            Order Your Favourite
          </Link>
        </div>

        {/* Displays a decorative food emoji */}
        <div className="offer-emoji">🍕</div>
      </section>

      {/* FOOTER */}
      {/* Footer contains website name and copyright information */}
      <footer className="home-footer">

        {/* Displays website branding */}
        <h2>🍽️ FoodieHub</h2>

        {/* Displays a short website tagline */}
        <p>Fresh Food, Happy Life ❤️</p>

        {/* Displays copyright year and ownership information */}
        <p>© 2026 FoodieHub. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

// Exporting Home component so it can be imported and used in App.jsx
export default Home;