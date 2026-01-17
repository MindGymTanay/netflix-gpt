import { useState } from "react";
import Header from "./Header";
const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);

  const toggleSingInForm = () => {
    setIsSignInForm(!isSignInForm);
  };
  return (
    <div>
      <div>
        <Header />
      </div>
      <div className="absolute">
        <img
          src="https://i.pinimg.com/1200x/19/8b/2f/198b2f01e73b905772279616eccc7c65.jpg"
          alt="back-image"
        />
      </div>
      <form className="absolute p-12 bg-black w-3/12 my-36 mx-auto right-0 left-0 text-white rounded-lg bg-opacity-75">
        <h1 className="font-bold text-xl py-4">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h1>
        <input
          type="text"
          placeholder="Email Address"
          className="p-2 m-2 w-full my-4 bg-gray-700"
        />
        {!isSignInForm && (
          <input
            type="text"
            placeholder="Full Name"
            className="p-2 m-2 w-full my-4 bg-gray-700"
          />
        )}
        <input
          type="password"
          placeholder="Password"
          className="p-2 m-2 w-full my-4 bg-gray-700"
        />
        <button className="p-4 m-4 bg-red-700 w-full my-6 rounded-lg">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>
        <p className="py-6 cursor-pointer" onClick={toggleSingInForm}>
          {isSignInForm
            ? " New to Netflix? Sign Up Now"
            : "Already Registered sign up now"}
        </p>
      </form>
    </div>
  );
};
export default Login;
