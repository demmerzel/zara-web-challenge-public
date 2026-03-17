import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CartProvider, useCart } from "@/context/CartContext";

function TestComponent() {
  const {
    items,
    totalItems,
    totalValue,
    addItem,
    increaseItemQuantity,
    decreaseItemQuantity,
    removeItem,
  } = useCart();

  return (
    <div>
      <div>Total items: {totalItems}</div>
      <div>Total value: {totalValue}</div>
      <div>Lines: {items.length}</div>

      <button
        onClick={() =>
          addItem({
            productId: "1",
            name: "iPhone 16 Pro",
            brand: "Apple",
            storage: "256GB",
            color: "Negro",
            imageUrl: "http://example.com/iphone.jpg",
            price: 1000,
            quantity: 1,
          })
        }
      >
        Add item
      </button>

      <button
        onClick={() => increaseItemQuantity("1", "256GB", "Negro")}
      >
        Increase
      </button>

      <button
        onClick={() => decreaseItemQuantity("1", "256GB", "Negro")}
      >
        Decrease
      </button>

      <button
        onClick={() => removeItem("1", "256GB", "Negro")}
      >
        Remove
      </button>
    </div>
  );
}

describe("CartContext", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("añade un producto y actualiza totalItems y totalValue", async () => {
    const user = userEvent.setup();

    render(
      <CartProvider>
        <TestComponent />
      </CartProvider>
    );

    await user.click(screen.getByRole("button", { name: /add item/i }));

    expect(screen.getByText("Total items: 1")).toBeInTheDocument();
    expect(screen.getByText("Total value: 1000")).toBeInTheDocument();
    expect(screen.getByText("Lines: 1")).toBeInTheDocument();
  });

  it("incrementa y decrementa cantidad", async () => {
    const user = userEvent.setup();

    render(
      <CartProvider>
        <TestComponent />
      </CartProvider>
    );

    await user.click(screen.getByRole("button", { name: /add item/i }));
    await user.click(screen.getByRole("button", { name: /increase/i }));

    expect(screen.getByText("Total items: 2")).toBeInTheDocument();
    expect(screen.getByText("Total value: 2000")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /decrease/i }));

    expect(screen.getByText("Total items: 1")).toBeInTheDocument();
    expect(screen.getByText("Total value: 1000")).toBeInTheDocument();
  });

  it("elimina la línea al borrar el producto", async () => {
    const user = userEvent.setup();

    render(
      <CartProvider>
        <TestComponent />
      </CartProvider>
    );

    await user.click(screen.getByRole("button", { name: /add item/i }));
    await user.click(screen.getByRole("button", { name: /remove/i }));

    expect(screen.getByText("Total items: 0")).toBeInTheDocument();
    expect(screen.getByText("Total value: 0")).toBeInTheDocument();
    expect(screen.getByText("Lines: 0")).toBeInTheDocument();
  });
});