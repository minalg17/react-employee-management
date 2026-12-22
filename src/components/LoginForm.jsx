
function LoginForm({ onLogin }) {
    function handleSubmit(e) {
        e.preventDefault();
        onLogin();
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="email"
                placeholder="Enter email"
                required
            />

            <button type="submit">Login</button>
        </form>
    );
}

export default LoginForm;
