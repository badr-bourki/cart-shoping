// ═══════════════════════════════════════════
//  SHOPPING CART — script.js
//  DOM Events: quantity, delete, like, total
// ═══════════════════════════════════════════

// ─────────────────────────────────────────────────────────────
//  updateTotal()
//  Loops over every .cart-item still in the DOM,
//  reads its unit price (data-price) × current quantity,
//  updates the line price display, and recalculates the grand total.
// ─────────────────────────────────────────────────────────────
function updateTotal() {
  const items = document.querySelectorAll('.cart-item');
  let grandTotal = 0;

  items.forEach(function(item) {
    const unitPrice = parseFloat(item.dataset.price);          // e.g. 89.00
    const qty       = parseInt(item.querySelector('.qty-value').textContent); // e.g. 2
    const lineTotal = unitPrice * qty;

    // Update the individual line price shown on each row
    item.querySelector('.item-line-price').textContent = '$' + lineTotal.toFixed(2);

    grandTotal += lineTotal;
  });

  // Update summary footer
  document.getElementById('subtotal').textContent = '$' + grandTotal.toFixed(2);
  document.getElementById('total').textContent    = '$' + grandTotal.toFixed(2);

  // Update item count badge in header
  const count = items.length;
  const countEl = document.getElementById('item-count');
  if (count === 0) {
    countEl.textContent = 'Empty';
  } else {
    countEl.textContent = count + (count === 1 ? ' item' : ' items');
  }

  // If the cart is now empty, show the empty state message
  if (count === 0) {
    const container = document.getElementById('cart-items');
    container.innerHTML = `
      <div class="empty-cart">
        <span class="empty-icon">🛒</span>
        <p>Your cart is empty.</p>
      </div>
    `;
  }
}


// ─────────────────────────────────────────────────────────────
//  Event Delegation
//  One single listener on the cart container handles ALL clicks
//  instead of attaching individual listeners to every button.
//  We check e.target (or its closest ancestor) to decide what happened.
// ─────────────────────────────────────────────────────────────
document.getElementById('cart-items').addEventListener('click', function(e) {

  // ── 1. PLUS button — increase quantity ───────────────────────
  if (e.target.classList.contains('plus-btn')) {
    // Find the qty display inside the same .qty-wrap
    const qtyEl = e.target.closest('.qty-wrap').querySelector('.qty-value');
    qtyEl.textContent = parseInt(qtyEl.textContent) + 1;
    updateTotal();
    return; // done — no need to check the other conditions
  }

  // ── 2. MINUS button — decrease quantity (min 1) ──────────────
  if (e.target.classList.contains('minus-btn')) {
    const qtyEl  = e.target.closest('.qty-wrap').querySelector('.qty-value');
    const current = parseInt(qtyEl.textContent);
    if (current > 1) {
      qtyEl.textContent = current - 1;
      updateTotal();
    }
    return;
  }

  // ── 3. DELETE button — remove the item from the cart ─────────
  //   e.target could be the <button> itself OR the <svg> inside it
  const deleteBtn = e.target.closest('.delete-btn');
  if (deleteBtn) {
    const item = deleteBtn.closest('.cart-item');

    // Add CSS class that triggers the slide-out animation
    item.classList.add('removing');

    // Once the animation ends, physically remove the element and recalculate
    item.addEventListener('animationend', function() {
      item.remove();
      updateTotal();
    });
    return;
  }

  // ── 4. HEART button — toggle the "liked" state ───────────────
  //   e.target could be the <button> or the <svg> or a <path> inside
  const heartBtn = e.target.closest('.heart-btn');
  if (heartBtn) {
    heartBtn.classList.toggle('liked');
    // No price change needed — just a visual toggle
    return;
  }

});