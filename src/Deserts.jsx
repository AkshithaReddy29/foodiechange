
// Importing React to create the Deserts component
import React from "react";

// useDispatch is used to send actions to the Redux store
import { useDispatch } from "react-redux";

// Importing addToCart action to add desserts to the shopping cart
import { addToCart } from "./CartSlice";

// Importing CSS file to apply styling to the Desserts page
import "./Veg.css";

// Importing toast to display notification messages
import { toast } from "react-toastify";

// Deserts component: Displays all available dessert items
function Deserts() {

  // useDispatch creates a function to send actions to Redux
  const dispatch = useDispatch();

  // Creating an array containing dessert details
  // Each object represents one dessert with its name, price, rating, description and image
  const deserts = [
    {
      name: "Chocolate Cake",
      price: 1,
      rating: "4.9 ⭐",
      description: "Rich and delicious chocolate cake.",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
    },
    {
      name: "Vanilla Ice Cream",
      price: 100,
      rating: "4.8 ⭐",
      description: "Creamy and refreshing vanilla ice cream.",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600"
    },
    {
      name: "Strawberry Cheesecake",
      price: 220,
      rating: "4.9 ⭐",
      description: "Delicious cheesecake with fresh strawberries.",
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600"
    },
    {
      name: "Chocolate Donuts",
      price: 90,
      rating: "4.7 ⭐",
      description: "Soft donuts topped with chocolate.",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600"
    },
    {
      name: "Cupcakes",
      price: 120,
      rating: "4.8 ⭐",
      description: "Soft cupcakes with creamy frosting.",
      image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600"
    },
    {
      name: "Gulab Jamun",
      price: 80,
      rating: "4.9 ⭐",
      description: "Traditional sweet soaked in sugar syrup.",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gulabjamun_dessert.jpg"
    },
    {
      name: "Pancakes",
      price: 150,
      rating: "4.7 ⭐",
      description: "Fluffy pancakes served with syrup.",
      image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600"
    },
    {
      name: "Chocolate Cookies",
      price: 70,
      rating: "4.6 ⭐",
      description: "Crunchy cookies with chocolate chips.",
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600"
    }
  ];

  // return() displays the Desserts page in the browser
  return (
    <div className="veg-page">

      {/* DESSERTS MENU */}
      {/* Main section containing all available dessert products */}
      <section className="products">

        {/* Heading section of the Desserts page */}
        <div className="veg-heading">
          <span>OUR DESSERTS MENU</span>
          <h2>Explore Our Delicious Desserts</h2>
          <p>Enjoy our sweet and tasty treats!</p>
        </div>

        {/* product-grid arranges dessert cards in a grid layout */}
        <div className="product-grid">

          {/* map() loops through the deserts array */}
          {/* Creates an individual product card for each dessert */}
          {deserts.map((dessert) => (
            // key uniquely identifies each dessert card in React
            <div className="product-card" key={dessert.name}>

              {/* Displays the dessert image and its rating */}
              <div className="veg-image">

                {/* Displays the image of the dessert */}
                {/* src specifies the image URL and alt provides alternative text */}
                <img
                  src={dessert.image}
                  alt={dessert.name}
                />

                {/* Displays the rating of the dessert */}
                <span className="veg-rating">
                  {dessert.rating}
                </span>
              </div>

              {/* Contains dessert name, description and price */}
              <div className="veg-details">

                {/* Displays the dessert name */}
                <h3>{dessert.name}</h3>

                {/* Displays the dessert description */}
                <p>{dessert.description}</p>

                {/* Displays price and Add to Cart button */}
                <div className="veg-bottom">

                  {/* Displays the price of the dessert */}
                  <h4>₹{dessert.price}</h4>

                  {/* Button used to add the selected dessert to the cart */}
                  <button
                    className="add-cart-btn"

                    // onClick executes the function when the button is clicked
                    // dispatch sends the addToCart action to Redux
                    // ...dessert copies all dessert details
                    // id creates a unique identifier for the dessert
                    onClick={() => {
                      dispatch(
                        addToCart({
                          ...dessert,
                          id: "desert-" + dessert.name,
                        })
                      );

                      // Displays a success notification after adding the dessert
                      toast.success(
                        `${dessert.name} added to cart!`
                      );
                    }}
                  >
                    🛒 Add to Cart
                  </button>

                </div>
              </div>

            </div>
          ))}

        </div>
      </section>

    </div>
  );
}

// Exporting Deserts component so it can be imported and used in App.jsx
export default Deserts;