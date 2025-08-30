

const initialData = {
    name: "",
};

const myReducer = (state = initialData, action) => {
    switch (action.type) {
        case "UPDATE_NAME":
            return {
                ...state,
                name: action.payload,
            };
        default:
            return state;
    }
};

export default myReducer;