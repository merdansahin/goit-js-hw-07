document.addEventListener("DOMContentLoaded", () => {
  const categoriesList = document.querySelectorAll("#categories .item");
    const categoriesItems = document.querySelectorAll(".item");
    console.log(`Number of categories: ${categoriesList.length}`);

    Array.from(categoriesList).forEach(category => {
        const categoryTitle = category.querySelector("h2").textContent;
        const categoryElements = category.querySelectorAll("ul li").length;
        console.log(`Category: ${categoryTitle}`);
        console.log(`Elements: ${categoryElements}`);
    });

  categoriesItems.forEach(item => {
    item.style.listStyle = "none";
    item.style.paddingLeft = "0";

    const header = item.querySelector("h2");
    Object.assign(header.style, {
      padding: "10px 16px",
      fontSize: "24px",
      fontWeight: "600",
      color: "#2e2f42",
      marginBottom: "12px",
      marginLeft: "-15px",
      textAlign: "left",
      lineHeight: "1.3",
      letterSpacing: "0.04em",
    });


    const ul = item.querySelector("ul");
    ul.style.listStyle = "none";
    ul.style.paddingLeft = "0";

    const liItems = ul.querySelectorAll("li");
    liItems.forEach(li => {
      Object.assign(li.style, {
        backgroundColor: "#f6f6fe",
        border: "1px solid #ccc",
        borderRadius: "5px",
        padding: "8px 12px",
        marginBottom: "6px",
        fontSize: "16px",
        fontWeight: "400",
        color: "#2e2f42",
        display: "flex",
        alignItems: "center",
        width: "360px",
        height: "40px",
        letterSpacing: "0.04em",
        lineHeight: "1.5",  
      });
    });
  });
});
