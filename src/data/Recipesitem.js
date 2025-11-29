import cookieImage from '../assets/food/chips.jpg';
import chickenTikka from '../assets/food/chicken_tikka_masala.jpg';
import momoImage from '../assets/food/steam_momo.jpg';
import classicPizza from '../assets/food/pizza.jpg';
import vanillaCake from '../assets/food/vanilla_cake.jpg';
import alooParatha from '../assets/food/aloo_paratha.jpg';
import pancakesImage from '../assets/food/pancakes.jpg';
import chocolateMousse from '../assets/food/mousse.jpg';
import samosaImage from '../assets/food/samosa.jpg';
import biryaniImage from '../assets/food/biryani.jpg'
const Recipesitem = [
  {
    id: 1,
    title: "Chocolate Chip Cookies",
    category: "desserts",
    image:cookieImage ,
    description:"Classic homemade chocolate chip cookies that are crispy on the edges and chewy in the center. Perfect for a quick dessert.",
    video: "https://www.youtube.com/embed/PFJAuAWxuvI",
    ingredients: [
    "1 cup unsalted butter, softened",
    "1 cup white sugar",
    "1 cup brown sugar",
    "2 large eggs",
    "1 tsp vanilla extract",
    "3 cups all-purpose flour",
    "1 tsp baking soda",
    "1/2 tsp salt",
    "2 cups chocolate chips"
  ],
  steps: [
    "Preheat oven to 350°F (175°C).",
    "In a large bowl, cream together the butter, white sugar, and brown sugar until smooth.",
    "Beat in the eggs one at a time, then stir in the vanilla extract.",
    "Combine the flour, baking soda, and salt in a separate bowl and gradually blend into the butter mixture.",
    "Stir in the chocolate chips.",
    "Drop spoonfuls of dough onto ungreased baking sheets.",
    "Bake for 10-12 minutes, or until edges are golden brown.",
    "Allow cookies to cool for a few minutes before transferring to wire racks."
  ],
  nutrients: [
    "Calories: 200 kcal per cookie",
    "Carbohydrates: 28g",
    "Protein: 2g",
    "Fat: 10g",
    "Saturated Fat: 6g",
    "Fiber: 1g"
  ],
    reviews: [
      { user: "Sarah M.", comment: "Best cookies I've ever made! My family loved them." },
      { user: "John D.", comment: "Perfect recipe, followed it exactly and they turned out amazing." },
      { user: "Emily R.", comment: "These are now my go-to cookies for every occasion!" }
    ]
  },
  {
    id: 2,
    title: "Chicken Steam Momo",
    category: "snacks",
    image: momoImage,
    description:    "Soft and juicy steamed chicken momo, filled with spiced minced chicken and served with a tangy chili-garlic dipping sauce. A popular street food and appetizer in Nepal.",
    video: "https://www.youtube.com/embed/WtqnG7h0VFU",
    ingredients: [
    "250g minced chicken",
    "1 small onion, finely chopped",
    "2-3 garlic cloves, minced",
    "1-inch piece ginger, minced",
    "2 tbsp coriander leaves, chopped",
    "1 green chili, finely chopped",
    "1 tsp sesame oil",
    "1 tsp salt (or to taste)",
    "1 cup all-purpose flour",
    "Water for kneading dough"
  ],
  steps: [
    "Prepare the dough by mixing flour with water and a pinch of salt. Knead into a soft dough and let it rest for 20 minutes.",
    "In a bowl, mix minced chicken, onion, garlic, ginger, coriander, sesame oil, and salt.",
    "Divide the dough into small balls and roll each into thin circles.",
    "Place a spoonful of chicken filling in the center of each circle and fold the edges to seal the momo.",
    "Prepare a steamer and lightly oil the trays to prevent sticking.",
    "Steam the momo for 10-12 minutes until the chicken is fully cooked.",
    "Serve hot with chili-garlic sauce."
  ],
  nutrients: [
    "Calories: 200 kcal per 4 momo",
    "Carbohydrates: 25g",
    "Protein: 12g",
    "Fat: 7g",
    "Saturated Fat: 1.5g",
    "Fiber: 2g"
  ],
    reviews: [
      {
        user: "Aarav",
        comment: "Very authentic taste! Just like restaurant momos."
      },
      {
        user: "Riya",
        comment: "Juicy and delicious. My family loved it!"
      }
    ]
  },
  {
    id: 3,
    title: "Chicken Tikka Masala",
    category: "lunch",
    image: chickenTikka,
    description:    "Tender chicken pieces marinated in spices and yogurt, grilled to perfection, and simmered in a creamy, tomato-based masala sauce. A rich and aromatic dish perfect with naan or rice.",
    video: "https://www.youtube.com/embed/pJWvzoDdCYA",
    ingredients: [
    "500g boneless chicken, cut into cubes",
    "1 cup yogurt",
    "2 tbsp ginger-garlic paste",
    "1 tsp turmeric powder",
    "1 tsp chili powder",
    "1 tsp garam masala",
    "1 tsp cumin powder",
    "2 tbsp lemon juice",
    "2 tbsp oil",
    "1 large onion, finely chopped",
    "2-3 tomatoes, pureed",
    "1/2 cup heavy cream",
    "1 tsp coriander powder",
    "1/2 tsp fenugreek leaves (kasuri methi)",
    "1/2 tsp salt ",
    "Fresh coriander leaves for garnish"
  ],
    steps: [
    "In a bowl, mix yogurt, ginger-garlic paste, turmeric, chili powder, cumin powder, garam masala, lemon juice, and salt.",
    "Add chicken pieces to the marinade, coat well, and refrigerate for at least 1 hour.",
    "Heat oil in a pan and fry onions until golden brown.",
    "Add tomato paste, coriander powder, and cook until oil separates.",
    "Add marinated chicken pieces and cook until chicken is tender and cooked through.",
    "Stir in heavy cream and fenugreek leaves, simmer for 5 minutes.",
    "Garnish with fresh coriander leaves and serve hot with rice or naan."
  ],
  nutrients: [
    "Calories: 350 kcal per serving",
    "Carbohydrates: 10g",
    "Protein: 30g",
    "Fat: 22g",
    "Saturated Fat: 10g",
    "Fiber: 2g"
  ],
    reviews: [
      { user: "Priya S.", comment: "Better than takeout! The spices are perfectly balanced." },
      { user: "David L.", comment: "My new favorite curry recipe. So flavorful!" }
    ]
  },
  {
    id: 4,
    title: "Classic Pizza",
    category: "snacks",
    image:classicPizza,
    description:    "A simple yet delicious Classic Margherita Pizza with a crispy crust, tangy tomato sauce, and gooey mozzarella cheese, topped with fresh basil leaves. Perfect for a homemade Italian treat.",
    video: "https://www.youtube.com/embed/sv3TXMSv6Lw",
    ingredients: [
    "2 cups all-purpose flour",
    "1 tsp salt",
    "1 tsp sugar",
    "1 tsp active dry yeast",
    "3/4 cup warm water",
    "1 tbsp olive oil",
    "1/2 cup tomato sauce",
    "1/2 cups shredded mozzarella cheese",
    "Fresh basil leaves",
    "Optional: a pinch of oregano"
    ],
    steps: [
      "Activate the yeast by mixing it with warm water and sugar. Let it sit for 10 minutes until frothy.",
    "In a large bowl, mix flour and salt. Add yeast mixture and olive oil, knead into a soft dough.",
    "Cover and let the dough rise for 1-2 hours until doubled in size.",
    "Preheat oven to 475°F (245°C). Roll out the dough into a circular base.",
    "Spread tomato sauce evenly over the base.",
    "Sprinkle shredded mozzarella cheese on top.",
    "Add fresh basil leaves and a pinch of oregano if desired.",
    "Bake in preheated oven for 12-15 minutes until the crust is golden and cheese is melted.",
    "Slice and serve hot."
    ],
     nutrients: [
    "Calories: 300 kcal per slice",
    "Carbohydrates: 38g",
    "Protein: 12g",
    "Fat: 12g",
    "Saturated Fat: 5g",
    "Fiber: 2g"
  ],
    reviews: [
      { user: "Antonio R.", comment: "Simple and perfect. This is how pizza should be!" },
      { user: "Lisa K.", comment: "The crust came out amazing. My kids devoured it!" }
    ]
  },
  {
    id: 5,
  title: "Vanilla Cake",
  category: "desserts",
  image: vanillaCake,
  description:
"A light, fluffy, and moist vanilla cake with a delicate aroma, perfect for celebrations or a simple sweet treat.",
  video: "https://www.youtube.com/embed/prPThsQE9k4",
  ingredients: [
    "1 and 1/2 cups all-purpose flour",
    "1 cup sugar",
    "1/2 cup butter (softened)",
    "2 large eggs",
    "1 cup milk",
    "2 tsp baking powder",
    "1 tbsp vanilla essence",
    "1/4 tsp salt"
  ],
  steps: [
    "Preheat your oven to 350°F (180°C) and grease a cake tin.",
    "In a bowl, mix flour, baking powder, and salt.",
    "In another bowl, beat butter and sugar until creamy.",
    "Add eggs one at a time and whisk well.",
    "Add vanilla essence and mix.",
    "Gradually add dry ingredients and milk, mixing gently.",
    "Pour the batter into the cake tin.",
    "Bake for 30–35 minutes or until a toothpick comes out clean.",
    "Allow the cake to cool completely before slicing."
  ],
  nutrients: [
    "Calories: 240 kcal per slice",
    "Carbohydrates: 32g",
    "Protein: 4g",
    "Fat: 10g",
    "Sugar: 20g",
    "Fiber: 1g"
  ],
  reviews: [
    { user: "Aarati B.", comment: "Super soft and fluffy! My kids loved it." },
    { user: "Niraj S.", comment: "Perfect recipe. It rose beautifully!" },
    { user: "Salina R.", comment: "Very tasty and easy to make. Will try again!" }
  ]
  },
  {
  id: 6,
  title: "Aloo Paratha",
  category: "lunch",
  image: alooParatha, 
  description:
    "Aloo Paratha is a popular North Indian stuffed flatbread made with whole wheat dough and spiced mashed potatoes. Soft, flavorful, and perfect with curd or pickle.",
  video: "https://www.youtube.com/embed/Tycx153bIRQ",
  ingredients: [
    "2 cups whole wheat flour",
    "4 medium potatoes (boiled and mashed)",
    "2 green chilies (finely chopped)",
    "1 tsp ginger paste",
    "1 tsp cumin seeds",
    "1/2 tsp turmeric powder",
    "1 tsp garam masala",
    "1 tsp coriander powder",
    "1 tbsp chopped coriander leaves",
    "1/2 tsp salt",
    "Water (for kneading)",
    "Ghee or oil (for roasting)"
  ],
  steps: [
    "Boil potatoes until soft, peel, and mash them.",
    "Mix mashed potatoes with green chilies, ginger paste, spices, coriander, and salt.",
    "In another bowl, knead wheat flour with water to form a soft dough. Rest for 10 minutes.",
    "Divide dough into equal balls. Roll one ball into a small circle.",
    "Place potato filling in the center and seal the edges.",
    "Gently roll into a flat paratha using a rolling pin.",
    "Heat a tawa and cook the paratha on both sides with ghee or oil until golden spots appear.",
    "Serve hot with curd, pickle, or butter."
  ],
  nutrients: [
    "Calories: 210 kcal per paratha",
    "Carbohydrates: 32g",
    "Protein: 5g",
    "Fat: 7g",
    "Fiber: 3g"
  ],
  reviews: [
    { user: "Ritika D.", comment: "Authentic and delicious! My family loved it." },
    { user: "Manish K.", comment: "Perfect breakfast recipe, very soft and tasty." },
    { user: "Priya S.", comment: "Turned out really good! Simple and easy steps." }
  ]
  },
  {
  id: 7,
  title: "Fluffy Pancakes",
  category: "breakfast",
  image: pancakesImage, 
  description:
    "These fluffy homemade pancakes are soft, light, and perfect for a delicious breakfast. Made with simple ingredients and ready in minutes!",

  video: "https://www.youtube.com/embed/lUUbG1wxLDI", 
  ingredients: [
    "1 cup all-purpose flour",
    "2 tbsp sugar",
    "1 tsp baking powder",
    "1/2 tsp baking soda",
    "1/4 tsp salt",
    "1 cup milk",
    "1 large egg",
    "2 tbsp melted butter",
    "1 tsp vanilla extract",
    "Butter or oil (for cooking)"
  ],
  steps: [
    "In a bowl, mix flour, sugar, baking powder, baking soda, and salt.",
    "In another bowl, beat the egg and mix it with milk, melted butter, and vanilla extract.",
    "Pour the wet ingredients into the dry ingredients and whisk gently until combined.",
    "Heat a non-stick pan on medium flame and grease lightly.",
    "Pour a ladle of batter onto the pan and cook until bubbles appear.",
    "Flip and cook the other side until golden brown.",
    "Serve warm with syrup, butter, fruits, or honey."
  ],
  nutrients: [
    "Calories: 180 kcal per pancake",
    "Carbohydrates: 25g",
    "Protein: 5g",
    "Fat: 6g",
    "Sugar: 5g"
  ],
  reviews: [
    { user: "Aayusha", comment: "Super soft and yummy! Best pancakes ever." },
    { user: "Kevin", comment: "Very easy recipe. My kids loved it!" },
    { user: "Maria", comment: "Perfect texture and taste. Highly recommended!" }
  ]
},
{
  id: 8,
  title: "Samosa",
  category: "snacks",
  image: samosaImage,
  description:
    "Crispy, golden, and perfectly spiced Vegetable Samosas. These triangular pastries are filled with a savory mixture of potatoes, peas, and aromatic spices, making them the ultimate snack or appetizer. Perfect for tea-time, parties, or anytime cravings strike!",
  video: "https://www.youtube.com/embed/-glo5CNDsZU",
  ingredients: [
    "2 cups all-purpose flour",
    "4 tbsp oil or ghee",
    "1/2 tsp salt",
    "Water (as needed for dough)",
    "2 large potatoes, boiled and mashed",
    "1/2 cup green peas, boiled",
    "1 tsp cumin seeds",
    "1 tsp coriander powder",
    "1/2 tsp garam masala",
    "1/2 tsp turmeric powder",
    "1/2 tsp chili powder",
    "1/2 tsp Salt",
    "Oil for deep frying"
  ],
  steps: [
    "In a bowl, mix flour, salt, and 4 tbsp oil. Add water gradually to knead into a smooth dough. Cover and set aside for 20 minutes.",
    "Heat 1 tbsp oil in a pan. Add cumin seeds. When they crackle, add mashed potatoes and peas.",
    "Add coriander powder, garam masala, turmeric, chili powder, and salt. Mix well and cook for 5 minutes. Let it cool.",
    "Divide dough into equal portions. Roll each portion into a ball, then flatten and roll into oval shapes.",
    "Cut each oval in half. Form a cone shape from each half and fill with the potato-pea mixture.",
    "Seal the edges using water to prevent filling from escaping.",
    "Heat oil in a deep pan. Fry samosas on medium heat until golden and crispy.",
    "Drain on paper towels and serve hot with chutney or sauce."
  ],
  nutrients: [
    "Calories: 180 kcal per samosa",
    "Carbohydrates: 22g",
    "Protein: 4g",
    "Fat: 9g",
    "Saturated Fat: 2g",
    "Fiber: 2g"
  ],
  reviews: [
    { user: "Anita", comment: "Crispy and full of flavor, just like homemade!" },
    { user: "Rahul", comment: "Perfect snack for tea time. Loved it!" }
  ],
},  
{
  id: 9,
  title: "Chocolate Mousse",
  category: "desserts",
  image: chocolateMousse,
  description:
    "A rich, silky, and irresistibly smooth Chocolate Mousse that melts in your mouth with every spoonful. Made with dark chocolate, whipped cream, and airy beaten egg whites, this classic French dessert delivers the perfect balance of sweetness and deep chocolate flavor. Elegant, creamy, and surprisingly easy to make—perfect for any occasion.",
  video: "https://www.youtube.com/embed/G8LsRmap16c",
  ingredients: [
    "200g dark chocolate (70%)",
    "3 large eggs, separated",
    "1 cup heavy whipping cream",
    "3 tbsp sugar",
    "1 tsp vanilla essence",
    "A pinch of salt",
    "Chocolate shavings for garnish"
  ],
  steps: [
    "Melt the dark chocolate using a double boiler or microwave. Let it cool slightly.",
    "Separate egg yolks and whites. Beat yolks with sugar until pale and creamy.",
    "Add vanilla essence and melted chocolate to the yolk mixture; mix well.",
    "Beat egg whites with a pinch of salt until stiff peaks form.",
    "Whip the heavy cream until soft peaks form.",
    "Gently fold the whipped cream into the chocolate mixture.",
    "Carefully fold in the egg whites to keep the mousse airy.",
    "Spoon the mousse into serving glasses and refrigerate for 3–4 hours.",
    "Garnish with chocolate shavings before serving."
  ],
  nutrients: [
    "Calories: 320 kcal",
    "Carbohydrates: 24g",
    "Protein: 6g",
    "Fat: 24g",
    "Sugar: 18g",
    "Saturated Fat: 14g"
  ],
  reviews: [
    { user: "Sophie", comment: "Light, creamy, and absolutely delicious!" },
    { user: "Arjun", comment: "So easy and tastes like a restaurant dessert." }
  ],
},
  {
  id: 10,
  title: "Chicken Biryani",
  category: "lunch",
  image: biryaniImage,

  description:
    "Aromatic and flavorful Chicken Biryani made with tender chicken pieces, basmati rice, and a blend of traditional Indian spices. This classic one-pot dish is layered to perfection with herbs, fried onions, and saffron, delivering a feast that’s both rich in taste and visually appealing.",
  video: "https://www.youtube.com/embed/aleED1mc5kI",
  ingredients: [
    "2 cups basmati rice",
    "500g chicken, cut into pieces",
    "2 large onions, thinly sliced",
    "2 tomatoes, chopped",
    "1/2 cup yogurt",
    "2 tbsp ginger-garlic paste",
    "2-3 green chilies",
    "1/4 cup fresh coriander leaves, chopped",
    "1/4 cup mint leaves, chopped",
    "1 tsp cumin seeds",
    "2-3 bay leaves",
    "4-5 cloves",
    "2-3 cardamom pods",
    "1-inch cinnamon stick",
    "1 tsp turmeric powder",
    "1 tsp red chili powder",
    "2 tsp biryani masala",
    "Salt to taste",
    "4 cups water",
    "3-4 tbsp ghee or oil"
  ],
  steps: [
    "Wash and soak the basmati rice for 30 minutes.",
    "Heat ghee/oil in a large pan. Add cumin seeds, bay leaves, cloves, cardamom, and cinnamon.",
    "Add sliced onions and fry until golden brown. Remove half for garnishing.",
    "Add ginger-garlic paste and green chilies, fry for 2 minutes.",
    "Add chicken pieces, turmeric, chili powder, biryani masala, and salt. Cook until chicken is partially done.",
    "Add chopped tomatoes and yogurt, cook until the chicken is tender.",
    "In another pot, boil water with a little salt and cook the rice until 70% done. Drain.",
    "Layer the partially cooked rice over the chicken mixture. Sprinkle fried onions, coriander, and mint leaves on top.",
    "Cover and cook on low heat (dum) for 20-25 minutes until rice is fully cooked and flavors are infused.",
    "Serve hot with raita or salad."
  ],
  nutrients: [
    "Calories: 450 kcal per serving",
    "Carbohydrates: 55g",
    "Protein: 28g",
    "Fat: 15g",
    "Saturated Fat: 5g",
    "Fiber: 3g"
  ],
  reviews: [
    { user: "Priya", comment: "Perfect balance of spices, delicious and aromatic!" },
    { user: "Rajesh", comment: "Cooked it exactly like this recipe, turned out amazing." }
  ],
},
];

export default Recipesitem;