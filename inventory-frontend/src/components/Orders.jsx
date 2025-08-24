import { useEffect, useState } from "react";

export const Orders = () => {
  const [id, setId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("Buy your favorite product");

  useEffect(() => {
    (async () => {
      try {
        if (id) {
          const response = await fetch(`http://localhost:8000/products/${id}`);
          const content = await response.json();
          const price = parseFloat(content.price) * 1.2;
          setMessage(`Your product price is $${price}`);
        }
      } catch (e) {
        setMessage("Buy your favorite product");
      }
    })();
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:8001/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        quantity,
      }),
    });

    setMessage("Thank you for your order!");
  };

  return (
    <div className="max-w-2xl mx-auto py-10">
      <h2 className="text-2xl font-semibold text-center mb-4">Checkout</h2>
      <p className="text-center text-gray-600 mb-8">{message}</p>

      <form onSubmit={submit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Product ID
          </label>
          <input
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            onChange={(e) => setId(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Quantity
          </label>
          <input
            type="number"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
        >
          Buy
        </button>
      </form>
    </div>
  );
};
