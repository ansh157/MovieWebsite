import jwt from 'jsonwebtoken'


export const createToken = async (res, userId) => {
    const token = await jwt.sign(userId, process.env.JWT, {
        expiresIn: "24hr"
    });
    // i need a res to respond.
    res.cookie("jwt", token);

    return token;
}