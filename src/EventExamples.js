function EventExamples(){
    const changeInput = (eve) => {
        console.log(`Input Name: ${eve.currentTarget.name}`)
        console.log(`Input Value: ${eve.currentTarget.value}`)
    }
    const buttonClick = () => {
        alert("Button has been clicked")
    }
    const formSubmission = (e) => {
        e.preventDefault();
        console.log("Form has been submitted")
    }

    return <section>
        <form onSubmit={formSubmission}>
            <h2>Typical Form</h2>
            <input type="text" name="examples" style={{margin: "1rem 0", padding: "0.2rem"}} onChange={changeInput} placeholder='Enter Text' />
        </form>
            <button onClick={buttonClick} >click me</button>
    </section> 
}

export default EventExamples