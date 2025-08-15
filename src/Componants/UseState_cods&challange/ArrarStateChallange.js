import { useState } from "react";

export default function ArrarStateChallange() {
  // states
  let [myProduct, setMyProduct] = new useState([
    {
      id: 0,
      name: "Burger",
      count: 3,
    },
    {
      id: 1,
      name: "chile frise",
      count: 2,
    },
    {
      id: 2,
      name: "potatos",
      count: 4,
    },
  ]);
  let [pending, setPending] = useState(2);
  let [completed, setcompleted] = useState(2);
  // My Functions
  function handelCount(id) {
    let newProduct = [...myProduct].map((el) => {
      return el.id === id ? { ...el, count: el.count + 1 } : el;
    });
    setMyProduct(newProduct);
  }

  function handelCountdel(id) {
    let newProducts = [];
    for (let product of myProduct) {
      if (product.id === id) {
        if (product.count > 1) {
          let newProduct = {
            ...product,
            count: product.count - 1,
          };
          newProducts.push(newProduct);
        } else {
        }
      } else {
        newProducts.push(product);
      }
    }
    setMyProduct(newProducts);
  }

  async function handleBuy() {
    await setPending((e) => {
      console.log("from 1 " + e);
      return e + 1;
    });

    await setTimeout((e) => {
      setcompleted((c) => {
        return c + 1;
      });
      setPending((w) => {
        return w - 1;
      });
    }, 3000);
  }

  // export data to page
  let Data = myProduct.map((element) => {
    return (
      <>
        <hr />
        <hr />
        <li key={element.id}>
          {" "}
          {element.name}
          {` (${element.count}) `}
          <button
            onClick={() => {
              handelCount(element.id);
            }}
          >
            +
          </button>
          <button
            onClick={() => {
              handelCountdel(element.id);
            }}
          >
            -
          </button>
        </li>
      </>
    );
  });
  return (
    <>
      <div>
        <p>
          pending <strong>{pending}</strong>
        </p>
        <p>
          completed <strong>{completed}</strong>
        </p>
        <button onClick={handleBuy}>Buy</button>
      </div>
      <div>{Data}</div>
    </>
  );
}
