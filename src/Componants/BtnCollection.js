import ButtonComponant from "./ButtonComponant";

export default function BtnCollection() {
  const catigury = [
    {
      id: 1,
      title: "Updated posts",
      child: <h1>Hi</h1>,
    },
    {
      id: 2,
      title: "old posts",
    },
    {
      id: 3,
      title: "spicial posts",
    },
  ];

  const catiguryList = catigury.map((cat) => {
    return (
      <ButtonComponant key={cat.id} title={cat.title}>
        {cat.child}
      </ButtonComponant>
    );
  });

  return (
    <div className="btn-container">
      {catiguryList}
      {/* <ButtonComponant>
        <h1>first component</h1>
      </ButtonComponant>
      <ButtonComponant>
        <p>second Comp</p>
      </ButtonComponant>
      <ButtonComponant>
        <h3>therd comp</h3>
      </ButtonComponant> */}
    </div>
  );
}
