export const initialState = { data: [], isLoading: false, errorMessage: "" };

export const userReducer = (state, action) => {
  switch (action.type) {
    case "GET_DATA":
      return { ...state, isLoading: true, data: [], errorMessage: "" };
    case "SET_DATA":
      return {
        ...state,
        isLoading: false,
        errorMessage: "",
        data: action.payload,
      };
    case "SET_ERROR":
      return {
        ...state,
        data: [],
        isLoading: false,
        errorMessage: action.payload.message,
      };
    default:
      return state;
  }
};
