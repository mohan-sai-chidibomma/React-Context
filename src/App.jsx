import Counter from "./components/Counter";
import Users from "./components/Users";

import styles from "./app.module.css";
import { useReducer, useState } from "react";
import { UserContext } from "./context/UserContext";
import { initialState, userReducer } from "./util";

function App() {
  const [count, setCount] = useState(0);
  const [userData, userDispatch] = useReducer(userReducer, initialState);
  return (
    <UserContext.Provider value={{ userData, count, setCount, userDispatch }}>
      <h1>Demo App for React's Context and React's useReducer</h1>
      <main className={styles.main}>
        <Counter />
        <Users />
      </main>
    </UserContext.Provider>
  );
}

export default App;
