// Fonction pour recalculer le total
function updateTotal() {
    let total = 0;
    document.querySelectorAll('.cart-item').forEach(item => {
        const qty = parseInt(item.querySelector('.qty').textContent);
        const pricePerUnit = parseFloat(item.dataset.price);
        const itemTotal = qty * pricePerUnit;
        item.querySelector('.price').textContent = itemTotal + ' €';
        total += itemTotal;
    });
    document.getElementById('total-price').textContent = total.toFixed(2);
}

// Gestion des événements
document.getElementById('cart').addEventListener('click', function(e) {
    const target = e.target;
    const item = target.closest('.cart-item');

    if (!item) return;

    // Bouton +
    if (target.classList.contains('plus')) {
        let qtyElem = item.querySelector('.qty');
        qtyElem.textContent = parseInt(qtyElem.textContent) + 1;
        updateTotal();
    }

    // Bouton -
    if (target.classList.contains('minus')) {
        let qtyElem = item.querySelector('.qty');
        let currentQty = parseInt(qtyElem.textContent);
        if (currentQty > 1) {
            qtyElem.textContent = currentQty - 1;
            updateTotal();
        }
    }

    // Bouton supprimer
    if (target.classList.contains('remove-btn')) {
        item.remove();
        updateTotal();
    }

    // Bouton cœur
    if (target.classList.contains('heart')) {
        target.classList.toggle('liked');
    }
});

// Initialisation du total au chargement
updateTotal();
