import React, { useRef } from "react";
import styles from "./Home.module.css";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { userInfo } from "../../store/slices/userSlice";
import axios from "axios";

const Home = ({ setHomeTrue }) => {
  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = nameRef.current.value;
    const email = emailRef.current.value;
    const password = passwordRef.current.value;

    if (!name || !email || !password) {
      return toast.error("All fields are required");
    }

    try {
      const response = await axios.post("http://localhost:8000/api/signup", {
        name,
        email,
        password,
      });

      console.log(response);

      if (response) {
        dispatch(userInfo(response.data.newUser));
        setHomeTrue("false");
        return toast(`${response.data.newUser.name} is successfull signed up.`);
      } else {
        return toast.error("Something went wrong");
      }
    } catch (error) {
      console.log(error);
      return toast.error("Internal Server Error");
    }
  };

  return (
    <div className={styles.homeContainer}>
      {/* heading */}
      <div className={styles.heading}>
        <h1>Smart Calculator</h1>
        <p>Fast • Simple • Stylish</p>
      </div>

      {/* card */}
      <div className={styles.card}>
        {/* image */}
        <div className={styles.imageContainer}>
          <img src="/homeimage.webp" alt="calculator" />
        </div>

        {/* signup form */}
        <div className={styles.formContainer}>
          <h2>Sign Up</h2>

          <form>
            <input ref={nameRef} type="text" placeholder="Enter your name" />

            <input ref={emailRef} type="email" placeholder="Enter your email" />

            <input
              ref={passwordRef}
              type="password"
              placeholder="Enter your password"
            />

            <button onClick={handleSubmit} type="submit">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Home;
