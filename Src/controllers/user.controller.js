import { asyncHandler } from "../utils/asyncHandler.js";   

const registerUser = asyncHandler( async (req , res) =>
{
    res.status(200).json({
        message: "salman you are working good"
    })
})

export { registerUser };