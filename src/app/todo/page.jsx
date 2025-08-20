"use client";
import { useState } from "react";

const Page = () => {
    const [inputValue, SetInputvalue] = useState("");
    const [save, setSave] = useState([]);
    console.log("", inputValue)

    const addTodo = () => {
        setSave([...save, { task: inputValue, id: Date.now() }])
    };

    const div = save.map((hello, index) => {
        return <div key={index}>{hello.task}</div>
    });

    console.log(save);
    return (
        <div>
            <input placeholder="add task" onChange={(e) => SetInputvalue(e.target.value)} />
            <button onClick={addTodo}>add</button>
            <div>{div}</div>
        </div>

    );
};

export default Page;