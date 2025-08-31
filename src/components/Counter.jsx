import { useContext, useState } from "react";

import styles from "./counter.module.css";
import axios from "axios";
import { UserContext } from "../context/UserContext";

export default function Counter() {
  const [value, setValue] = useState(1);

  const {
    count,
    setCount,
    userDispatch,
    userData: { isLoading },
  } = useContext(UserContext);

  const handleIncrement = () => {
    setCount((prevCount) => prevCount + value);
  };
  const handleDecrement = () => {
    setCount((prevCount) => prevCount - value);
  };
  const handleInputChange = (e) => {
    setValue(+e.target.value);
  };

  const handleGetData = async () => {
    let userData;
    userDispatch({ type: "GET_DATA" });
    try {
      const { data } = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );
      userData = data;
      userDispatch({ type: "SET_DATA", payload: userData });
    } catch (e) {
      userDispatch({ type: "SET_ERROR", payload: e });
    }
  };

  return (
    <section className={styles.section}>
      <h2>Counter Component</h2>
      <div>
        Count: <strong>{count}</strong>
      </div>
      <input
        type="number"
        name="number"
        value={value}
        onChange={handleInputChange}
      />
      <button type="button" onClick={handleIncrement}>
        Increment
      </button>
      <button type="button" onClick={handleDecrement}>
        Decrement
      </button>
      <button type="button" onClick={handleGetData} disabled={isLoading}>
        {isLoading ? "Loading..." : "Get data from an API"}
      </button>
    </section>
  );
}
