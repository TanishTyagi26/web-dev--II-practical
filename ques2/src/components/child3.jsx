import React, { useContext } from 'react'
import MyStore from './MyStore'

function Child3() {
    let {name,age}=useContext(MyStore)
    return (
    <div>
        child3
        <h1>Name:{name}</h1>
        <h1>Age:{age}</h1>
    </div>
    )
}

export default Child3;
