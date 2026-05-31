import React, { useReducer, useState } from "react";
import styles from "./Calculator.module.css";
import { useSelector } from "react-redux";

// -------------pure function-------------
const handleValueFunction = (state, action) => {
  if (action.type === "=") {
    state = eval(state).toString();
  } else if (action.type === "AC") {
    state = "";
  } else if (action.type === "DEL") {
    state = state.slice(0, -1);
  } else {
    state = state + action.type;
  }

  return state;
};

const Calculator = () => {
  const [value, dispatchValue] = useReducer(handleValueFunction, "");
  // const [value, setValue] = useState("");

  const name = useSelector((state) => state.user.name);
  console.log(name);

  const digits = [
    "AC",
    "DEL",
    "%",
    "/",
    "7",
    "8",
    "9",
    "*",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    "0",
    ".",
    "=",
  ];

  // --------------logic for useReducer() hook--------------
  const handleClick = (val) => {
    dispatchValue({ type: val });
  };

  // --------logic for useState() hook-----------
  // const handleClick = (val) => {
  //   if (val === "=") {
  //     setValue(eval(value));
  //   } else if (val === "AC") {
  //     setValue("");
  //   } else if (val === "DEL") {
  //     setValue(value.slice(0, -1));
  //   } else {
  //     setValue(value + val);
  //   }
  // };

  return (
    <div className={styles.outerContainer}>
      {/* heading */}
      <div className={styles.heading}>
        <h1> {name}'s Calculator</h1>
      </div>

      {/* calculator */}
      <div className={styles.calculator}>
        {/* screen */}
        <div className={styles.screen}>
          <input value={value} className={styles.input} type="text" readOnly />
        </div>

        {/* buttons */}
        <div className={styles.buttonContainer}>
          {digits.map((val, index) => (
            <button
              onClick={() => handleClick(val)}
              key={index}
              className={`${styles.button} ${
                val === "="
                  ? styles.equalBtn
                  : val === "AC" || val === "DEL"
                    ? styles.actionBtn
                    : ["+", "-", "*", "/", "%"].includes(val)
                      ? styles.operatorBtn
                      : ""
              }`}
            >
              {val}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Calculator;
