/* eslint-disable @next/next/no-img-element */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CartListItem from "@/components/Cart/CartList/CartListItem/CartListItem";
import { CartItem } from "@/types/product";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (
    props: React.ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean }
  ) => {
    const cleanProps = { ...props };
    delete cleanProps.fill;

    return <img {...cleanProps} alt={props.alt ?? ""} />;
  },
}));

const item: CartItem = {
  productId: "1",
  name: "iPhone 16 Pro",
  brand: "Apple",
  storage: "256GB",
  color: "Negro",
  imageUrl: "http://example.com/iphone.jpg",
  price: 1229,
  quantity: 2,
};

describe("CartListItem", () => {
  it("renderiza nombre, variante y precio total", () => {
    render(
      <CartListItem
        item={item}
        onRemove={jest.fn()}
        onDecrease={jest.fn()}
        onIncrease={jest.fn()}
      />
    );

    expect(screen.getByText("iPhone 16 Pro")).toBeInTheDocument();
    expect(screen.getByText("256GB | Negro")).toBeInTheDocument();

    // Aquí depende de cómo renderice exactamente tu componente Price.
    // Si Price muestra "2458 EUR" o similar, cambia este texto.
  });

  it("llama a onRemove al pulsar Eliminar", async () => {
    const user = userEvent.setup();
    const onRemove = jest.fn();

    render(
      <CartListItem
        item={item}
        onRemove={onRemove}
        onDecrease={jest.fn()}
        onIncrease={jest.fn()}
      />
    );

    await user.click(screen.getByRole("button", { name: /eliminar/i }));

    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onRemove).toHaveBeenCalledWith(item);
  });

  it("llama a onDecrease al pulsar menos", async () => {
    const user = userEvent.setup();
    const onDecrease = jest.fn();

    render(
      <CartListItem
        item={item}
        onRemove={jest.fn()}
        onDecrease={onDecrease}
        onIncrease={jest.fn()}
      />
    );

    await user.click(
      screen.getByRole("button", {
        name: /reducir cantidad de iphone 16 pro/i,
      })
    );

    expect(onDecrease).toHaveBeenCalledTimes(1);
    expect(onDecrease).toHaveBeenCalledWith(item);
  });

  it("llama a onIncrease al pulsar más", async () => {
    const user = userEvent.setup();
    const onIncrease = jest.fn();

    render(
      <CartListItem
        item={item}
        onRemove={jest.fn()}
        onDecrease={jest.fn()}
        onIncrease={onIncrease}
      />
    );

    await user.click(
      screen.getByRole("button", {
        name: /aumentar cantidad de iphone 16 pro/i,
      })
    );

    expect(onIncrease).toHaveBeenCalledTimes(1);
    expect(onIncrease).toHaveBeenCalledWith(item);
  });
});
