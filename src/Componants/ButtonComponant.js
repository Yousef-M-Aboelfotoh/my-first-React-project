export default function ButtonComponant(props) {
  let ch = props.children;
  return (
    <div>
      <button className="btn">
        {props.title}
        {ch}
      </button>
    </div>
  );
}
