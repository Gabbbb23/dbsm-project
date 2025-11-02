import { useState } from "react";

const LoginPage = () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <form class="loginCard" action="" method="GET">
                <label class="header" id="header-top">Please enter your details</label>
                <label class="header" id="header-bottom">Welcome to AlayDugo</label>

                <input class='login' placeholder='Email Address' type='email' name='email' autocomplete required/>
                <input class='login' id='password' placeholder='Password' type={showPassword ? "text" : "password"} name='password' required/>
                <div class='showPassword'>
                <input type='checkbox' checked={showPassword} onChange={() => setShowPassword(!showPassword)}/>
                <label>Show Password</label>
                <a class='forgotPassword' href='/'>Forgot Password</a>
                </div>

                <input class='submit' type='submit' value='Log In'/>
                <input class='google' type='button' value='Sign in with Google'/>
                <div class='signUp'>
                <label>Don't have an account? <a href='/SignUp'>Sign up.</a></label>
                </div>
            </form>
        </>
    )
}

export default LoginPage;