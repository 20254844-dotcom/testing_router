import { useRef } from "react";

function Uncontrolled () {
    const nameRef = useRef<HTMLInputElement>(null);
    const courseRef = useRef<HTMLInputElement>(null);
    const feedbackRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (nameRef.current && courseRef.current && feedbackRef.current) {
            const data = {
                name: nameRef.current.value,
                course: courseRef.current.value,
                feedbackRef: feedbackRef.current.value
            }
            console.log("Uncontrolled nigga.", data);
            alert("Check the console for submitted data");
        }
    }
    
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" ref={nameRef} placeholder="Enter name" /><br />

            <input type="text" ref={courseRef} placeholder="Enter course"/><br />

            <input type="text" ref={feedbackRef} placeholder="Enter feedback"/><br />

            <button type="submit">Submit</button>



        </form>

    ) 
}
export default Uncontrolled