import './navbar.css'

export default function Navbar(props) {

    return (

        <nav>
            <button onClick={() => {
                props.func(true)
            }} id='create-profile'>Create Profile</button> 
        </nav>
    )
}