import User from '../model/user.model.js' ;
import bcrypt from 'bcryptjs';

export const signUp = async(req,res) => {
    try {
        const {fullname,email,password}=req.body ;
        const hashPassword = await bcrypt.hash(password,10);
        console.log(hashPassword);
        const userExist = await User.findOne({email});
        if(userExist){
          return  res.status(201).json({ message: "User already exists." });
        }
        else{
            const password = hashPassword ;
            const newUser = new User({fullname,email,password});
            await newUser.save() ;
            res.status(200).json({message: "Successfully user created"}) ;
        }
    } catch (error) {
        console.log("error : ",error) ;
        res.status(500).json({ message: "Internal Server Error" }) ;
    }
};

export const login = async(req,res) => {
    try {
       const {email,password}=req.body ;
       // console.log(email);
        const UserA = await User.findOne({email});
        console.log("first is : ",UserA) ;

        let UserAPassword = await UserA.password ;
        const isMatch = await bcrypt.compare(password, UserAPassword);
        console.log("your is match is : ", isMatch) ;
       // const isMatch = (password===UserAPassword) ? "true" : "false"  ;

        console.log("your wanted data is : ",UserAPassword) ;
        console.log("your entered data is : ",password) ;
       // console.log("Result is : ", password==UserAPassword)
       // console.log("isMatch : ", isMatch) ;
        if(isMatch){      // first put negative and then positive
          return res.status(200).json({ message: "successfully logged in" , User : {
            _id : UserA._id,
            email : UserA.email,
            password : UserA.password
         }});
        }
        else{
          return res.status(301).json({message: "Invalid Credentials"}) ;
            // console.log(User);
        }
    } catch (error) {
        console.log("error : ", error) ;
        res.status(500).json({ message: "Internal Server Error" }) ;
    }
};
