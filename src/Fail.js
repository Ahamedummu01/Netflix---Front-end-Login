

function Fail() {

    


    return (
        <div>
            <div className="failed-container">
                <div className="failed-box">
                    <div className="cross">✕</div>
                    <h1>Login Failed</h1>
                    <p>Invalid username or password.</p>
                    <button onClick={() => window.location.href = "/"}>
                        Try Again
                    </button>
                </div>
            </div>
        </div>
    )

}
export default Fail