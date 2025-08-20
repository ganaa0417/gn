"use client";

import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useState } from "react";

const Page = () => {
    const [countries, setCountries] = useState([]);
    const params = useParams();
    const CountryName = params.CountryName;
    const fetchData = async () => {
        const response = await fetch(
            `https://restcountries.com/v3.1/name/${CountryName}`
        );
        const data = await response.json();
        console.log(data);

        setCountries(data);
    };

    useEffect(() => {
        fetchData();
    }, []);
    return (
        <div className="">
            <div className="text-[42px]">flags of world</div>
            <div className=" flex flex-col gap-10">
                <hr className="" />
                <div className="text-[42px] font-bold">{countries[0]?.name.official}</div>
                <hr className="" />
            </div>
            <div className="flex gap-10" >
                <div className="flex gap-x-10 gap-y-10 pt-10 flex-col">
                    <img className="w-100 h-50 ml-20" src={countries[0]?.flags.png} />
                </div>
                <div className="gap-y-10">
                    <div className="flex gap- flex-col ">
                        <div className=" gap-20 mt-10px">capital:</div>
                        <div className="text-[40px] font-bold">{countries[0]?.capital}</div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="">area:</div>
                        <div className="text-[40px] font-bold">{countries[0]?.area} sq km</div>
                    </div>
                    <div className="flex gap-y-10">
                        <div>population:</div>
                        <div className="text-[40px] font-bold">{countries[0]?.population}</div>
                    </div>
                    <div className="flex gap-y-10">
                        <div>location:</div>
                        <div className="text-[40px] font-bold">{countries[0]?.continents}</div>
                    </div>
                    <div className="flex gap-y-10">
                        <div><a href={countries[0]?.maps.openStreetMaps}>See the map</a></div>
                    </div>
                    <div>
                        <div>region:</div>
                        <div className="text-[40px] font-bold">{countries[0]?.region}</div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Page;