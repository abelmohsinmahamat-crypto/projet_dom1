// Sélection du prix total
let totalPrice = document.getElementById("total-price");

// Variable du total
let total = 0;

// Sélection de toutes les cartes produits
let cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  // Sélection des éléments
  let plusBtn = card.querySelector(".fa-plus-circle");
  let minusBtn = card.querySelector(".fa-minus-circle");
  let quantity = card.querySelector(".quantity");
  let heartBtn = card.querySelector(".fa-heart");
  let deleteBtn = card.querySelector(".fa-trash-alt");
  let unitPrice = card.querySelector(".unit-price");

  // Prix du produit
  let price = parseInt(unitPrice.innerText);

  // Quantité initiale
  let count = 0;

  // Ajouter quantité
  plusBtn.addEventListener("click", function () {
    count++;
    quantity.innerText = count;

    total += price;
    totalPrice.innerText = total + " $";
  });

  // Diminuer quantité
  minusBtn.addEventListener("click", function () {
    if (count > 0) {
      count--;
      quantity.innerText = count;

      total -= price;
      totalPrice.innerText = total + " $";
    }
  });

  // Cœur rouge au clic
  heartBtn.addEventListener("click", function () {
    heartBtn.classList.toggle("text-danger");
  });

  // Supprimer le produit
  deleteBtn.addEventListener("click", function () {
    // Retirer le prix du total
    total -= count * price;
    totalPrice.innerText = total + " $";

    // Supprimer la carte
    card.parentElement.remove();
  });
});