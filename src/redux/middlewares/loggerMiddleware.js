//loggerMiddleware.js

// create and export middleware function here

export const loggerMiddleware = (store) => (next) => (action) => {
    console.log(action.type);
    let result = next(action);
    return result;
};


