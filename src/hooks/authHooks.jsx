import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router"
import { toast } from "react-toastify";
import { addUser } from "../features/AuthSlice";


export const useAuth = ()=>{
    const dispatch = useDispatch()
    const navigate = useNavigate();
    const [registeredUsers, setRegisteredUsers] = useState(
        JSON.parse(localStorage.getItem("registeredUsers")) || []
    )

    const {register, handleSubmit, reset, formState:{errors}} = useForm();

    const registerForm = (data)=>{
        const arr = [...registeredUsers, data];
        setRegisteredUsers(arr);
        localStorage.setItem("registeredUsers", JSON.stringify(arr));
        toast.success("User registered...")
    };
    
    const loginForm = (data)=>{
        const user = registeredUsers.find((registeredUser)=>{
           return registeredUser.email === data.email && registeredUser.password === data.password;
        })

        if(!user){
            toast.error("Invalid email or password");
            return;
        }
        dispatch(addUser(user));
        localStorage.setItem("loggedInUser", JSON.stringify(user))
        toast.success("User Logged in");
        reset();
    };

    return {
        navigate,
        register,
        handleSubmit,
        reset,
        errors,
        registerForm,
        loginForm,
    }
}