import { useState } from "react";
import './Country.css'

export default function CountryShow({europ, visitedCountries}){
    const {ccn3, name, flags} =europ;
    const style ={
        border:"2px solid goldenrod",
        margin:"20px",
        padding:"20px"
    }
    const [visited, setVisited] =useState(false)

    const visit =()=>{
        
        setVisited(!visited);
    }
    const [list, setList] =useState(false);
    return(
        <>
        <div style={style}>
            <strong>{name.common}</strong>
            <p>Code: {ccn3}</p>
            <img src={flags.png} alt="" />
            <button onClick={visit}>
        {visited ? 'visited':'wanna visit'}
            </button>

            <button onClick={()=>{
                visitedCountries(europ)
                setList(true)
                }} className={list ? 'disabled':'visible'}>
                Add to list
            </button>
        </div>
        </>
    )
}