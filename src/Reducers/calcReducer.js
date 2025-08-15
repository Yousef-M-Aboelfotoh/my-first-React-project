// reducer function
export default function resultReducer(resultState, action) {
  const type = action.type;
  if (type === "sum") {
    const { fNum, sNum } = action.payload;
    return Number(fNum) + Number(sNum);
  } else if (type === "sub") {
    const { fNum, sNum } = action.payload;
    return fNum - sNum;
  } else if (type === "mul") {
    const { fNum, sNum } = action.payload;
    return fNum * sNum;
  } else if (type === "div") {
    const { fNum, sNum } = action.payload;
    return fNum / sNum;
  }
}
