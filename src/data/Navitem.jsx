const Navitem = [
  { id: 1, title: "Home", to: "/" },
  { id: 2, title: "About", to: "/about" },
  { 
    id: 3, 
    title: "Recipes", 
    to: "#", 
    dropdown: [
      { id: 31, title: "All Recipes", to: "/recipes" },
      { id: 33, title: "Breakfast", to: "/breakfast" },
      { id: 34, title: "Lunch/Dinner", to: "/lunch"},
      { id: 35, title: "Snacks", to:"/snacks"},
      // { id: 36, title: "Dinner", to:"/dinner"},
      { id: 37, title: "Desserts", to: "/desserts"}
    ] 
  },
  // { id:4, title: "Create", to: "/create"},
  // {id:5, title:"Admin" , to:"/admin"},
  // {id:6, title:"Register", to:"/register"}
];
export default Navitem;