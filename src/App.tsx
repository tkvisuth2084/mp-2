import { useEffect, useState } from 'react';
import styled from 'styled-components';
import "./App.css"
import PotterList from "./components/potterList.tsx";
import type {Potter} from "./types/potter.ts";

const WrapperDiv = styled.div`
    width: 60vw;
    margin: 0 auto;
`

export default function App(){
    const[data, setData] = useState<Potter[]>([]);

    useEffect(()=>{
        async function fetchData(){
            const res = await fetch("https://potterapi-fedeperin.vercel.app/en/characters");
            const results : Potter[] = await res.json();
            setData(results);
        }
        fetchData()
            .then(()=>console.log("everything is gucci"))
            .catch((e)=>console.log("error:"+ e));
    },[data.length]);



    return (
        <WrapperDiv>
            <PotterList data={data}/>
        </WrapperDiv>

    )

}
