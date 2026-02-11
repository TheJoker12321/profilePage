import Button from '../button/button'
import './card.css'

export default function Card(props) {

    console.log(props);
    
    return (

        <div className='cards'>

            <div className='header-profile'>
                <img src={props.profile[2] === 'male' ? 'src/components/card/avatarImage/male.png' : 'src/components/card/avatarImage/female.jpg'} alt={props.alt | null} />
                <h3>{props.profile[0]}</h3>
            </div>

            <div className='description'>
                {props.profile[1]}
            </div>
            <div className='button-div'>
                <Button id="button" title="click"/>
            </div>
            
        </div>
    )
}