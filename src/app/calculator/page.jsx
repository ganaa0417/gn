"use client"
import { useState, useEffect } from "react";
const Page = () => {
    const [inputValue, setInputvalue] = useState(0);
    const [inputValue1, setInputvalue1] = useState(0);
    const [mul, setMul] = useState("+");
    const [res, setResult] = useState(0)
    const input = (event) => {
        setInputvalue(event.target.value);
    };
    const symbols = (event2) => {
        setMul(event2.target.value)
    };
    const input1 = (event1) => {
        setInputvalue1(event1.target.value)
    }
    const resp = () => {
        if (mul === "+") {
            setResult(Number(inputValue) + Number(inputValue1))
        } else if (mul === "-") {
            setResult(Number(inputValue) - Number(inputValue1))
        } else if (mul === "*") {
            setResult(Number(inputValue) * Number(inputValue1))
        } else if (mul === "%") {
            setResult(Number(inputValue) / Number(inputValue1))
        }
    };
    useEffect(() => {
        resp()
    }, [inputValue, inputValue1, mul]);
    console.log(inputValue)
    console.log(inputValue1)
    console.log(mul)
    console.log(res)
    return (
        <div>
            <input className="border border-gray-300" value={inputValue} onChange={input} />
            <select value={mul} onChange={symbols}>
                <option value="+">+</option>
                <option value="-">-</option>
                <option value="*">*</option>
                <option value="%">/</option>
            </select>
            <button className="border bg-gray-200 px-2 py-1" onClick={() => resp()}>=</button>
            <div>
                <input className="border border-gray-300" value={inputValue1} onChange={input1} />
            </div>
            <div>
                result:{res}
            </div>
        </div>

    );
}
export default Page