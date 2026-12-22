import React from "react"; // Imports the React library to create React components.
import { useDispatch } from "react-redux"; // Imports useDispatch to send actions to the Redux store.
import { addToCart } from "./CartSlice"; // Imports the addToCart action from CartSlice.
import { toast } from "react-toastify"; // Imports toast to display notification messages.
import "./Nonveg.css"; // Imports CSS styles for the Non-Vegetarian page.

function Nonveg() { // Defines the Nonveg component.
  const dispatch = useDispatch(); // Creates dispatch to send actions to the Redux store.

  // Stores all non-vegetarian food details in an array.
  const foods = [
    {
      name: "Chicken Curry", // Name of the food item.
      price: 220, // Price of the food item.
      rating: "4.8 ⭐", // Customer rating of the food item.
      description: "Delicious spicy chicken curry.", // Short description of the food.
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Ce_grayscale%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/7/2/a21c3f0e-eccb-42a2-9802-afb9cc1ca1ab_fc199cfe-edc0-4077-b562-b573aeaccd20.jpg" // Image URL of the food.
    },
    {
      name: "Chicken Biryani",
      price: 250,
      rating: "4.9 ⭐",
      description: "Traditional aromatic chicken biryani.",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/f_auto%2Cq_auto%2Cfl_lossy/RX_THUMBNAIL/IMAGES/VENDOR/2025/1/10/5eedf96d-ebca-4940-b590-197b2b04ebd3_1024533.jpg"
    },
    {
      name: "Grilled Chicken",
      price: 280,
      rating: "4.7 ⭐",
      description: "Juicy and delicious grilled chicken.",
      image: "https://dineout-media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_600%2Ch_468/DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2025/11/18/2df28171-44c3-44b5-acbc-23dc47522982_image1785a2e6c5688a48a58328bd20f501fe5c.JPG"
    },
    {
      name: "Chicken 65",
      price: 180,
      rating: "4.6 ⭐",
      description: "Crispy and spicy chicken starter.",
      image: "https://onestophalal.com/cdn/shop/articles/chicken_65_recipe_800x.jpg?v=1728185058"
    },
    {
      name: "Fish Fry",
      price: 200,
      rating: "4.7 ⭐",
      description: "Crispy fried fish with spices.",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto/FOOD_CATALOG/IMAGES/CMS/2025/9/2/e53c8e24-cd89-455c-8e5e-0d2596f718f3_d258bc22-55f6-413c-b679-ace50cdcd6ee.jpg_compressed"
    },
    {
      name: "Mutton Biryani",
      price: 320,
      rating: "4.9 ⭐",
      description: "Flavorful biryani with tender mutton.",
      image: "https://antera.com.au/assets/images/dishes/mutton_biryani.jpg"
    },
    {
      name: "Chicken Tikka",
      price: 240,
      rating: "4.8 ⭐",
      description: "Smoky and spicy chicken tikka.",
      image: "https://static.wixstatic.com/media/6e28fb_57ea7b17375e47aa853a0253b3ccb01a~mv2.png/v1/fill/w_980%2Ch_815%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/6e28fb_57ea7b17375e47aa853a0253b3ccb01a~mv2.png"
    },
    {
      name: "Prawn Fry",
      price: 290,
      rating: "4.7 ⭐",
      description: "Delicious prawns cooked with spices.",
      image: "https://b.zmtcdn.com/data/pictures/chains/8/22486178/f798e825aae94c4e859622a4f9368e54.jpeg"
    },
    {
      name: "Egg Curry",
      price: 150,
      rating: "4.5 ⭐",
      description: "Homemade spicy egg curry.",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Ce_grayscale%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2024/9/10/23da3ec2-c50c-4060-919e-22b49b9078e8_4330f2de-11c4-475e-96fc-6f460da022ce.png"
    },
    {
  name: "Butter Chicken",
  price: 270,
  rating: "4.8 ⭐",
  description: "Creamy tomato-based chicken curry.",
  image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600"
},
    {
      name: "Chicken Shawarma",
      price: 160,
      rating: "4.7 ⭐",
      description: "Delicious chicken wrapped in soft bread.",
      image: "https://cafezad.com/pluto-images/funnel/images/db44b414-366c-4243-bf9a-8b394e3ab237?fit=cover&w=810"
    },
    {
      name: "Chicken Nuggets",
      price: 190,
      rating: "4.6 ⭐",
      description: "Golden and crispy chicken nuggets.",
      image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/mcnuggets.jpg"
    },
    {
      name: "Tandoori Chicken",
      price: 300,
      rating: "4.9 ⭐",
      description: "Traditional tandoori chicken with spices.",
      image: "https://d1w7312wesee68.cloudfront.net/KTBwoKyEbgeyAP63vc9Nv14-S6b3uVI2BUlihr91oD8/resize%3Afit%3A720%3A720/plain/s3%3A/toasttab/menu_service/restaurants/918ea78f-1cc0-47d4-909b-5888d19e4e34/MenuItem/1555d107-7ede-4e0e-929a-04823b0777e3.jpg"
    },
    {
      name: "Fish Curry",
      price: 230,
      rating: "4.7 ⭐",
      description: "Fresh fish cooked in spicy curry.",
      image: "https://bombaykitchen.co/pluto-images/funnel/images/fb8ebd32-e6ae-4cb9-9258-ac8f3843e0ca?fit=cover&w=810"
    },
    {
      name: "Chilli Chicken",
      price: 210,
      rating: "4.8 ⭐",
      description: "Indo-Chinese chicken tossed with sauces.",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Ce_grayscale%2Cc_fit/corvujvljbeacf66n1m0"
    },
    {
      name: "Mutton Curry",
      price: 310,
      rating: "4.8 ⭐",
      description: "Rich and flavorful traditional mutton curry.",
      image: "https://www.livehindustan.com/lh-img/uploadimage/library/2022/07/08/16_9/16_9_6/mutton_curry_1657285905.jpg"
    },
    {
      name: "Chicken Fried Rice",
      price: 200,
      rating: "4.6 ⭐",
      description: "Fried rice with chicken and vegetables.",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/f_auto%2Cq_auto%2Cfl_lossy/gy12zvglproiua7i2emj"
    },
    {
      name: "Prawn Biryani",
      price: 290,
      rating: "4.8 ⭐",
      description: "Aromatic rice cooked with delicious prawns.",
      image: "https://b.zmtcdn.com/data/dish_photos/858/af14b05399a7f071d6b5238f87ea9858.png"
    }
  ];

  return (
    // Main container of the Non-Vegetarian page.
    <div className="nonveg-page">

      {/* Hero section of the Non-Vegetarian page. */}
      <section className="nonveg-hero">
      </section>

      {/* Section that displays all non-vegetarian food items. */}
      <section className="nonveg-products" id="nonveg-products">

        {/* Heading and description of the menu section. */}
        <div className="nonveg-heading">
          <span>OUR NON-VEGETARIAN MENU</span>
          <h2>Explore Our Delicious Dishes</h2>
          <p>Discover your favourite non-vegetarian meals.</p>
        </div>

        {/* Grid container used to display the food cards. */}
        <div className="nonveg-grid">

          {/* map() loops through the foods array and creates a card for each food item. */}
          {foods.map((food) => (
            // Each food card uses the food name as its unique key.
            <div className="nonveg-card" key={food.name}>

              {/* Displays the food image and its rating. */}
              <div className="nonveg-image">
                <img
                  src={food.image} // Displays the image using the URL stored in the food object.
                  alt={food.name} // Provides alternative text for the image.
                  loading="lazy" // Loads the image when it is needed on the page.
                />

                {/* Displays the rating of the food item. */}
                <span className="nonveg-rating">
                  {food.rating}
                </span>
              </div>

              {/* Displays the food name, description, price and cart button. */}
              <div className="nonveg-details">
                <h3>{food.name}</h3>

                <p>{food.description}</p>

                {/* Displays the price and Add to Cart button. */}
                <div className="nonveg-bottom">
                  <h4>₹{food.price}</h4>

                  {/* Button used to add the selected food item to the cart. */}
                  <button
                    className="add-cart-btn"
                    onClick={() => {
                      // Sends the selected food details to the Redux cart.
                      dispatch(
                        addToCart({
                          ...food, // Copies all properties of the selected food object.
                          id: "nonveg-" + food.name // Creates a unique ID for the non-vegetarian item.
                        })
                      );

                      // Displays a success notification after adding the item.
                      toast.success(
                        `${food.name} added to cart!`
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

      {/* Footer section displayed at the bottom of the page. */}
      <footer className="nonveg-footer">
        <h2>🍽️ FoodieHub</h2>
        <p>Fresh Food, Happy Life ❤️</p>
        <p>© 2026 FoodieHub. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

// Exports the Nonveg component so it can be imported and used in other files.
export default Nonveg;