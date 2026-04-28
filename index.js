let potatoRecipe = "Boil 2 medium potatoes until soft, peel, and mash them. Add chopped onion, green chili (optional), coriander leaves, salt, red chili powder, and a little lemon juice. Mix well to make a flavorful filling. Take 2 bread slices and spread butter or green chutney on one side. Place the potato mixture on one slice and cover with the other. Heat a pan, apply butter on the outer sides, and toast until golden brown and crispy. Cut into halves and serve hot with tomato ketchup or chutney. This quick potato sandwich is perfect for breakfast or a light snack."
let subwayRecipe = "Take a long bread roll (like a sub). Slice it open and lightly toast if you like. Spread mayonnaise, mustard, or your favorite sauce on both sides. Add layers of fresh vegetables such as lettuce, tomato slices, cucumber, onions, and capsicum. For filling, add sliced cheese, boiled potatoes, paneer, or cooked chicken. Sprinkle salt, black pepper, oregano, and chili flakes for extra flavor. You can also add a drizzle of sweet onion or mint sauce. Close the sandwich, press gently, and cut into halves. Your homemade Subway-style sandwich is ready to enjoy fresh and delicious."
let chickenRecipe = "Cook 1 cup boneless chicken (boiled or grilled) and shred it. In a bowl, mix the chicken with mayonnaise, salt, black pepper, and a little mustard or chili sauce for flavor. You can also add chopped onion or celery for crunch. Take 2 bread slices and spread butter lightly. Place lettuce leaves on one slice, then add the chicken mixture evenly. Cover with the second slice and press gently. Toast on a pan with a little butter until golden brown, or serve fresh. Cut into halves and enjoy your tasty chicken sandwich with ketchup or chips."
let cheeseRecipe = "Boil 1 cup sweet corn and drain it well. In a bowl, mix the corn with ½ cup grated cheese, a little butter, salt, black pepper, and chili flakes. You can add chopped capsicum or onion for extra crunch. Take 2 bread slices and spread butter on one side. Place the corn and cheese mixture evenly on one slice and cover with the other. Toast the sandwich on a pan or in a sandwich maker until golden brown and crispy. Cut into halves and serve hot with tomato ketchup or green chutney."

function getRecipe() {
  let selectedSandwich = document.getElementById("sandwiches").value
  console.log(selectedSandwich)
  let recipe = ` To make a delicious ${selectedSandwich} sandwich you will need :`

  if (selectedSandwich == "potato") {
    recipe += potatoRecipe
    document.getElementById("sandwich").src = "./potato.jpg"
  }
  if (selectedSandwich == "subway") {
    recipe += subwayRecipe
    document.getElementById("sandwich").src = "./subway.jpeg"
  }
  if (selectedSandwich == "chicken") {
    recipe += chickenRecipe
   document.getElementById("sandwich").src="./chicken.jpeg"
  }

  
    if (selectedSandwich == "cheeseCorn") {
      recipe += cheeseRecipe
    document.getElementById("sandwich").src="./cheese corn.jpeg"

    }

    document.getElementById("recipe").innerText = recipe
  }
