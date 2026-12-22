
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast } from "react-toastify";
import "./Veg.css";

function Veg() {
  const dispatch = useDispatch();

  const vegetables = [
    {
      name: "Paneer Butter Masala",
      price: 180,
      rating: "4.8 ⭐",
      description: "Creamy paneer cooked in rich tomato gravy.",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600"
    },
    {
      name: "Veg Biryani",
      price: 160,
      rating: "4.7 ⭐",
      description: "Aromatic rice cooked with fresh vegetables.",
      image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600"
    },
    {
      name: "Masala Dosa",
      price: 90,
      rating: "4.6 ⭐",
      description: "Crispy dosa served with chutney and sambar.",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600"
    },
    {
      name: "Veg Pizza",
      price: 199,
      rating: "4.8 ⭐",
      description: "Delicious pizza topped with fresh vegetables.",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },
    {
      name: "Paneer Tikka",
      price: 150,
      rating: "4.7 ⭐",
      description: "Grilled paneer marinated with Indian spices.",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600"
    },
    {
      name: "Veg Fried Rice",
      price: 130,
      rating: "4.5 ⭐",
      description: "Fresh vegetables tossed with flavourful rice.",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600"
    },
    {
      name: "Chole Bhature",
      price: 120,
      rating: "4.6 ⭐",
      description: "Spicy chickpea curry with fluffy bhature.",
      image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600"
    },
    {
      name: "Veg Burger",
      price: 110,
      rating: "4.5 ⭐",
      description: "Crispy vegetable patty with fresh toppings.",
      image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600"
    },
    {
      name: "Dal Makhani",
      price: 140,
      rating: "4.7 ⭐",
      description: "Rich and creamy black lentils cooked with spices.",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600"
    },
    {
      name: "Palak Paneer",
      price: 170,
      rating: "4.8 ⭐",
      description: "Soft paneer cubes in delicious spinach gravy.",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600"
    },
    {
      name: "Aloo Paratha",
      price: 80,
      rating: "4.6 ⭐",
      description: "Stuffed potato paratha served with curd.",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600"
    },
    {
      name: "Veg Manchurian",
      price: 150,
      rating: "4.7 ⭐",
      description: "Crispy vegetable balls tossed in spicy sauce.",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600"
    },
    {
      name: "Hakka Noodles",
      price: 130,
      rating: "4.5 ⭐",
      description: "Delicious noodles tossed with fresh vegetables.",
      image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600"
    },
    {
      name: "Pav Bhaji",
      price: 100,
      rating: "4.8 ⭐",
      description: "Spicy mashed vegetable curry with buttery pav.",
      image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600"
    },
    {
      name: "Mushroom Masala",
      price: 180,
      rating: "4.6 ⭐",
      description: "Fresh mushrooms cooked in flavorful masala.",
      image: "https://images.unsplash.com/photo-1505576399273-565b52d4ac71?w=600"
    },
    {
      name: "Kadai Paneer",
      price: 190,
      rating: "4.8 ⭐",
      description: "Paneer cooked with capsicum and Indian spices.",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600"
    },
    {
      name: "Idli Sambar",
      price: 70,
      rating: "4.6 ⭐",
      description: "Soft steamed idlis served with hot sambar.",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600"
    },
    {
      name: "Spring Rolls",
      price: 120,
      rating: "4.5 ⭐",
      description: "Crispy rolls stuffed with seasoned vegetables.",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600"
    }
  ];

  return (
    <div className="website">
      <section className="products" id="products">

        <div className="veg-heading">
          <span>OUR VEGETARIAN MENU</span>
          <h2>Explore Our Delicious Dishes</h2>
          <p>Discover your favourite vegetarian meals.</p>
        </div>

        <div className="product-grid">

          {vegetables.map((veg, index) => (
            <div className="product-card" key={index}>

              <div className="veg-image">
                <img src={veg.image} alt={veg.name} />
                <span className="veg-rating">
                  {veg.rating}
                </span>
              </div>

              <div className="veg-details">
                <h3>{veg.name}</h3>

                <p>{veg.description}</p>

                <div className="veg-bottom">
                  <h4>₹{veg.price}</h4>

                  <button
                    className="add-cart-btn"
                    onClick={() => {
                      dispatch(addToCart(veg));
                      toast.success(
                        `${veg.name} added to cart!`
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

      <footer className="veg-footer">
        <h2>🍽️ FoodieHub</h2>
        <p>Fresh Food, Happy Life ❤️</p>
        <p>© 2026 FoodieHub. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Veg;