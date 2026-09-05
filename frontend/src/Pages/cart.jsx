 function Cart({ handlePlaceOrder, showCart, setShowCart, cart, setCart }) {
  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <>
      {showCart && (
        <div
          className="cart__container"
          onClick={() => setShowCart(false)}
        >
          <div
            className="cart__dropdown"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Your Order</h3>

            {cart.length === 0 ? (
              <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
                Your cart is empty
              </p>
            ) : (
              <>
                {cart.map((item, index) => (
                  <div key={index} className="cart__item">
                    <span>{item.name}</span>
                    <span>₦{Number(item.price).toLocaleString()}</span>
                    <button
                      className="button button--danger"
                      style={{ padding: "0.2rem 0.6rem", fontSize: "0.75rem" }}
                      onClick={() =>
                        setCart(cart.filter((_, i) => i !== index))
                      }
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <div className="cart__total">
                  Total: ₦{total.toLocaleString()}
                </div>
                <button
                  className="button button--primary"
                  style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}
                  onClick={handlePlaceOrder}
                >
                  Place Order
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Cart;