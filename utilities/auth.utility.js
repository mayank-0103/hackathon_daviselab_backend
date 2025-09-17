import jwt from "jsonwebtoken";

const getJWTToken = (tokenData) => {
    return jwt.sign(tokenData, "mernw@#$");
};
console.log(getJWTToken({userId: '12Ar'}))

export const verifyJWTToken = (token) => {
    return jwt.verify(token, "mernw@#$");
};