// import { useNavigate } from "react-router-dom"

function Success() {

    // const navigate = useNavigate()

    // function gohome() {
    //     navigate("/")
    // }

    function openNetflix() {
        window.open("https://www.netflix.com/in/browse/genre/34399", "_blank");
    }


    return (
        <div>
            <div className="success-container">
                <div className="success-box">
                    <div className="tick">✓</div>
                    <h1>Login Successful</h1>
                    <p>Welcome! You have logged in successfully.</p>
                    <button onClick={openNetflix}>Continue</button>
                </div>
            </div>
        </div>
    )

}
export default Success