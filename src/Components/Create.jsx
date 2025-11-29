import React, { useState } from "react";

function Create() {
  const [recipe, setRecipe] = useState({
    title: "",
    description: "",
    ingredients: "",
    steps: ""
  });

  const handleChange = (e) => {
    setRecipe({
      ...recipe,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // For now just log data (you can save to backend/MySQL later)
    console.log("New Recipe Created:", recipe);

    alert("Recipe Created Successfully!");

    // Clear the form
    setRecipe({
      title: "",
      description: "",
      ingredients: "",
      steps: ""
    });
  };

  return (
    <div style={styles.container}>
      <h2>Create New Recipe</h2>

      <form onSubmit={handleSubmit} style={styles.form}>

        <label>Recipe Title:</label>
        <input
          type="text"
          name="title"
          value={recipe.title}
          onChange={handleChange}
          placeholder="Enter recipe title"
          required
          style={styles.input}
        />

        <label>Description:</label>
        <textarea
          name="description"
          value={recipe.description}
          onChange={handleChange}
          placeholder="Short description of recipe"
          required
          style={styles.textarea}
        />

        <label>Ingredients (comma separated):</label>
        <textarea
          name="ingredients"
          value={recipe.ingredients}
          onChange={handleChange}
          placeholder="E.g. Flour, Sugar, Eggs"
          required
          style={styles.textarea}
        />

        <label>Steps:</label>
        <textarea
          name="steps"
          value={recipe.steps}
          onChange={handleChange}
          placeholder="Step-by-step procedure"
          required
          style={styles.textarea}
        />

        <button type="submit" style={styles.button}>Create Recipe</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    width: "60%",
    margin: "auto",
    marginTop: "40px",
    padding: "20px",
    backgroundColor: "#f8f8f8",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  input: {
    padding: "10px",
    fontSize: "16px"
  },
  textarea: {
    padding: "10px",
    fontSize: "16px",
    minHeight: "100px"
  },
  button: {
    padding: "12px",
    fontSize: "18px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default Create;
