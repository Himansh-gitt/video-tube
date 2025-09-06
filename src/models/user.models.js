/*_id string pk
  username string 
  email string
  fullName string
  avatar string
  coverImage string
  watchHistory ObjectId[] videos
  password string
  refreshToken string
  createdBy Date
  updateAt Date
  */

  import mongoose, {Schema} from "mongoose";  // schema is to destructure 

  import bcrypt from "bcrypt";
  import jwt from "jsonwebtoken"

  const userSchema = new Schema(
  {
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trime: true,
        index: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trime: true,
    },

    fullname: {
        type: String,
        required: true,
        trime: true,
        index: true
    },
      avatar: {
        type: String,  //cloudinary URL
        required: true
      },

      coverImage: {
        type: String,  //cloudinary URL
      }, 

      watchHistory: [
      {
          type: Schema.Types.ObjectId,
          ref:"Video"
      }
    ],

    password: {
        type: String, 
        required: [true, "password is required"]
    },
    refreshToken: {
        type: String
    }

  },
  {timestamps: true}
)

userSchema.pre("save", async function(next) {
  // fixed in registration video
    if(!this.modified("password")) return next()
 
 this.password= bcrypt.hash(this.password, 10)

    next()
})

userSchema.methods.isPasswordCorrect= async function (password) {
   return  await bcrypt.compare(password, this.password)
    
}

userSchema.methods.generateAccessToken= function(){
    //short lived access token
   return jwt.sign({
       _id: this._id,
       email: this.email,
       username: this.username,
       fullname: this.fullname
    },
      process.env.ACCESS_TOKEN_SECRET, 
     {expiresIn: process.env.ACCESS_TOKEN_EXPIRY}
    );

}


userSchema.methods.generateRefreshToken= function(){
    //short lived access token
   return jwt.sign({
       _id: this._id,
       
    },
      process.env.REFRESH_TOKEN_SECRET, 
     {expiresIn: process.env.REFRESH_TOKEN_EXPIRY}
    );

}

export const User= mongoose.model("User", userSchema)