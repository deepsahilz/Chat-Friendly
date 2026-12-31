import generateToken from "../config/generateToken.js";
import User from "../models/userModel.js";

export const registerUser = async(req,res) => {
    const {name,email,password,pic} = req.body;

    if(!name || !email ||!password){
        response.status(400);
        throw new Error("Please enter all the fields");
    }
    const userExists = await User.findOne({email});
    
    if(userExists){
        res.status(400);
        throw new Error("User already exists");
    }

    const user = await User.create({
        name,email,password,pic
    });
    if (user){
        res.status(201).json({
            _id:user._id,
            name:user.name,
            email:user.email,
            pic:user.pic,
            token:generateToken(user._id)
        });    
    }
    else{
        res.status(400);
        throw new Error("Failed to create user");
    }
}

export const authUser = async (req, res) => {
    const { email, password } = req.body;
  
    try {
      const user = await User.findOne({ email });
  
      if (!user) {
        return res.status(404).json({ message: "User not found" }); // User doesn't exist
      }
  
      if (user && (await user.matchPassword(password))) {
        res.json({
          _id: user._id,
          name: user.name,
          email: user.email,
          pic: user.pic,
          token: generateToken(user._id),
        });
      } else {
        res.status(401).json({ message: "Invalid email or password" }); // Invalid password
      }
    } catch (error) {
      res.status(500).json({ message: "Server error" }); // Handle server errors
    }
};

// /api/user?search = piyush
export const allUsers = async (req, res) => {
  // console.log("yup")
    const keyword = req.query.search?{
        $or:[
            {name:{$regex:req.query.search, $options:"i"}},
            {email:{$regex:req.query.search, $options:"i"}}
        ]
    }:{};
    const users = await User.find(keyword)
    // const users = await User.find(keyword).find({_id:{$ne:req.user._id}})
    res.send(users);
}
  