// FEITO COM .THEN (MENOS USADO)

// country.addEventListener("click", async () => {
//   let countryName = country.dataset.country;

//    fetch(
//     `https://www.themealdb.com/api/json/v1/1/filter.php?a=${countryName}`,
//   )
//     .then((res) => res.json())
//     .then(async (data) => {
//       // AUMENTAR A QUANTIDADE DE NUMERO PARA APARECER NAS DIVS
//       for (let i = 0; i < 1; i++) {
//         const foodId = data.meals[i].idMeal;

//          fetch(
//           `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${foodId}`,
//         )
//           .then((res) => res.json())
//           .then((data) => {
//             const {
//               strMeal: foodN,
//               strCategory: foodC,
//               strMealThumb: foodI,
//             } = data.meals[0];
//             nameF.textContent = foodN;
//             imgF.src = foodI;
//             categoryF.textContent = foodC;
//           });
//       }
//     });
// });

// FEITO COM AWAIT (MAIS MODERNO)
// async function foodFetch(filter, img) {
//   // FEITO COM AWAIT (MAIS MODERNO)
//   try {
//     const response = await fetch(
//       `https://www.themealdb.com/api/json/v1/1/filter.php?a=${filter}`,
//     );

//     const data = await response.json();
