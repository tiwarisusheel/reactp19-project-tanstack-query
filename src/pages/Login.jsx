import { useAuth } from "../hooks/authHooks";


function Login() {
  const {navigate, register, handleSubmit, errors, loginForm} = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-center text-3xl font-bold text-gray-800">
          Welcome Back
        </h1>

        <p className="mb-8 text-center text-gray-500">
          Please enter your details to sign in.
        </p>

        <form onSubmit={handleSubmit(loginForm)}>
          <div className="mb-5">
            <label className="mb-2 block font-medium text-gray-700">
              Email Address
            </label>
            <input
              {...register("email", {
                required:"Email is required",
              })}
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
            />
            {errors.email && <p className="bg-red-700">{errors.email.message}</p> }
          </div>

          <div className="mb-5">
            <label className="mb-2 block font-medium text-gray-700">
              Password
            </label>
            <input
              {...register("password", {
                required:"Password is required",
                minLength:{
                  value:8,
                  message:"Minimum 8 characters are required"
                }
              })}
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
            />
            {errors.password && <p className="bg-red-700" >{errors.password.message}</p>}
          </div>

          <div className="mb-6 text-right">
            <a href="#" className="text-sm text-indigo-600">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <button
           onClick={()=> navigate("/register")}
           className="font-semibold text-indigo-600">
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;



// import { useDispatch, useSelector } from "react-redux"
// import { decrement, increment, incrementByValue } from "../features/CounterSlice"
// import { useState } from "react"

// const Login = () => {
//   const [addCount, setAddCount] = useState(null)
//   const {count} = useSelector((store)=> store.counter )
//   const dispatch = useDispatch()
//   return (
//     <div>
//         Login
//         <h1>Count is {count} </h1>
//         <button onClick={()=>dispatch(decrement())}>decrement</button>
//         <button onClick={()=>dispatch(increment())}>increment</button>
//         <br />
//         <input type="text" placeholder="Enter Count" onChange={(e)=>setAddCount(e.target.value)} />
//         <button onClick={()=>dispatch(incrementByValue(addCount))}>Add Count</button>
//     </div>
//   )
// }

// export default Login