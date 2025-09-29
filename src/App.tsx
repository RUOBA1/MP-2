import {useEffect, useState} from 'react'
import type {CharacterProps} from "./types";
import CharacterPreview from "./components/CharacterPreview";
import styled from "styled-components";

export default function App() {
  const [data, setData] = useState<CharacterProps[]>([]);

  const RickH2 = styled.h2`
      font-family: 'Times New Roman', serif;
      color: #00ff99;
      font-size: 2vw;
      margin: 1vw 0;
      text-align: center;
      background-color: #1b1b2f;
      padding: 0.5vw 1vw;
      border-radius: 8px;
    `;

  useEffect(() =>{
      async function fetchData(){
          const rawData=await fetch("https://rickandmortyapi.com/api/character");
          const actualData= await rawData.json();
          setData(actualData.results);
      }
      fetchData()
          .then(()=>console.log("Everything is good"))
          .catch((e)=>console.log("This error: " + e + " occurred."));
  },[data.length]);

  return (
    <>
        <RickH2>Rick and Morty Characters</RickH2>
        <div>
                <CharacterPreview character={data}/>
        </div>
    </>
  )
}
