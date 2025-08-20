"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const Page = () => {
  const [countries, setCountries] = useState([]);
  const [inputValue, setinputValue] = useState("");
  console.log(inputValue);
  const fetchData = async () => {
    const response = await fetch(
      "https://restcountries.com/v3.1/independent?status=true",
      {
        method: "GET",
      }
    );
    const data = await response.json();
    setCountries(data);
  };
  console.log(countries);

  const router = useRouter();

  useEffect(() => {
    fetchData();
  }, []);

  const Country = countries.filter((Country) => {
    return Country.name.official.toLowerCase().includes(inputValue)
  }).map((Country, index) => {
    return (
      <div onClick={() => { router.push(`${Country.name.official}`) }} key={index}>
        <img src={Country.flags.png} className="w-100 h-50" />
        <div>{Country.name.official}</div>
      </div>
    );
  });



  return (
    <div>
      <input className="border border-black" onChange={(event) => setinputValue(event.target.value)}
        value={inputValue}
      />
      <div className="flex justify-start">flags of world</div>
      <div className="flex flex-wrap w-screen gap-4 pr-70 pl-70 pt-10">
        {Country.length > 0 ? Country : "not found"}
      </div>
    </div>
  );


};



export default Page;
