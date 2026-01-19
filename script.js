const recipes = [
  { name: "Pasta", difficulty: "Easy", time: 20 },
  { name: "Biryani", difficulty: "Hard", time: 60 },
  { name: "Sandwich", difficulty: "Easy", time: 10 },
  { name: "Burger", difficulty: "Medium", time: 25 },
  { name: "Pizza", difficulty: "Medium", time: 30 }
];
const displayRecipes = (list) => {
  const container = document.getElementById("recipeList");
  container.innerHTML = "";

  list.map(recipe => {
    const div = document.createElement("div");
    div.innerHTML = `
      <h3>${recipe.name}</h3>
      <p>Difficulty: ${recipe.difficulty}</p>
      <p>Time: ${recipe.time} mins</p>
    `;
    container.appendChild(div);
  });
};

// Initial display
displayRecipes(recipes);
let currentRecipes = [...recipes];

const filterRecipes = (type) => {
  const filtered = recipes.filter(recipe => {
    if (type === "all") return true;
    if (type === "quick") return recipe.time < 30;
    return recipe.difficulty === type;
  });

  currentRecipes = filtered;
  displayRecipes(currentRecipes);
};
const sortByName = () => {
  const sorted = [...currentRecipes].sort((a, b) =>
    a.name.localeCompare(b.name)
  );
  displayRecipes(sorted);
};

const sortByTime = () => {
  const sorted = [...currentRecipes].sort((a, b) =>
    a.time - b.time
  );
  displayRecipes(sorted);
};
