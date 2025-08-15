export default function Post(props) {
  let title = props.title;
  let body = props.body;
  let children = props.children;
  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div className="posts">
          <h1>Post Title {title + " npmfrom comp"}</h1>
          <div className="hr"></div>
          <p>post body {body}</p>
          <div>{children}</div>
        </div>
      </div>
    </>
  );
}
