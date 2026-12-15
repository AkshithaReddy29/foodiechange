
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import "./Veg.css";
import { toast } from "react-toastify";

function Deserts() {
  const dispatch = useDispatch();

  const deserts = [
    {
      name: "Chocolate Cake",
      price: 180,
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

  return (
    <div className="veg-page">

      {/* DESSERTS MENU */}
      <section className="products">

        <div className="veg-heading">
          <span>OUR DESSERTS MENU</span>
          <h2>Explore Our Delicious Desserts</h2>
          <p>Enjoy our sweet and tasty treats!</p>
        </div>

        <div className="product-grid">

          {deserts.map((dessert) => (
            <div className="product-card" key={dessert.name}>

              <div className="veg-image">
                <img
                  src={dessert.image}
                  alt={dessert.name}
                />

                <span className="veg-rating">
                  {dessert.rating}
                </span>
              </div>

              <div className="veg-details">

                <h3>{dessert.name}</h3>

                <p>{dessert.description}</p>

                <div className="veg-bottom">

                  <h4>₹{dessert.price}</h4>

                  <button
                    className="add-cart-btn"
                    onClick={() => {
                      dispatch(
                        addToCart({
                          ...dessert,
                          id: "desert-" + dessert.name,
                        })
                      );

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

export default Deserts;
