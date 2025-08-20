// import { useState } from "react";
// import TestComponents from "./_component/TestComponents";
// useState
// export default function Home() {
//   return (
//     <div>
//       {/* <div>hello test</div> */}
//       {/* <TestComponents ner="gn" too={20} /> */}
//       <button>add</button>
//       <div>{count}</div>
//     </div>
//   );

// }
// "use client";
// import React, { useState } from "react";
// function add1() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <div> {count} </div>
//       <button onClick={() => setCount(count + 1)}>Click . </button>

//       <button onClick={() => setCount(count - 1)}>minus</button>
//     </div>
//   );
// }
// export default add1;
const Page = async () => {
  const response = await fetch(
    "https://restcountries.com/v3.1/independent?status=true",
    {
      method: "GET",
    }
  );
  const data = await response.json();
  console.log(data[0]);
  return <div>test</div>;
};
export default Page;
