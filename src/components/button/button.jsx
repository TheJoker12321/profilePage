import { useState } from "react"
import Card from "../card/card"

export default function Button(props) {

    function createProfile(event) {

        event.preventDefault()
        props.func(false)
        props.cardFunc(...props.cards, [props.profile])
    }
    return (

        <button id={props.id} onClick={createProfile}>
            {props.title}
        </button>
    )

}