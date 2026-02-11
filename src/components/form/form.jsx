import Button from '../button/button'
import './form.css'

export default function Form(props) {

    console.log(props);
    

    return ( 
    <div className="form">
        <h2>Add a New Profile</h2>
        <form>
            <label>Profile Name</label>
            <input 
            type="text" 
            required
            onChange={(e) => props.setFuncs[0](e.target.value)}
            />
            <label htmlFor="description">Profile Description</label>
            <textarea id="description" required onChange={(e) => props.setFuncs[1](e.target.value)}></textarea>
            <label htmlFor="gender">Gender</label>
            <select id="gender" onChange={(e) => {props.setFuncs[2](e.target.value); console.log("hi");}}>
                <option style={{display: "none"}}>Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
            </select>
            <Button id="submit" title="submit" func={props.func} cardFunc={props.setFuncs[3]} cards={props.cards} profile={props.profile}/>
        </form>
    </div>
    )
}