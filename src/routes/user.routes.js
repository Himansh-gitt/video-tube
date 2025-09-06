 import { Router } from "express";
 
 import { registerUser ,logoutUser, loginUser, refreshAccessToken, changeCurrentPassword, getCurrentUser,getUserChannelProfile, updateAccountDetails, updateUserAvatar, updateUserCoverImage, getWatchHistory } from "../controllers/user.controller.js";
 import { upload } from "../middlewares/multer.middlewares.js";
 import { verifyjwt } from "../middlewares/auth.middlewares.js";

 const router= Router()


 //unsecured routes
 router.route("/register").post(
    upload.fields([
        {
            name: "avatar",
            maxCount:1
        }, {
            name: "coverImage",
            maxCount: 1
        }
    ]),

    registerUser)

router.route("/login").post(loginUser)
router.route("/refresh-token").post(refreshAccessToken)



    //secured routes
 router.route("/logout").post(verifyjwt, logoutUser)
 
 router.route("/change-password").post(verifyjwt, changeCurrentPassword)
 router.route("/change-user").get(verifyjwt, getCurrentUser)
 router.route("/c/:username").get(verifyjwt, getUserChannelProfile)
 router.route("/update-account").patch(verifyjwt, updateAccountDetails)
 router.route("/avatar").patch(verifyjwt, upload.single("avatar"), updateUserAvatar)
 router.route("/cover-image").patch(verifyjwt, upload.single("coverImage"), updateUserCoverImage)
 router.route("/history").get(verifyjwt, getWatchHistory)






 export default router