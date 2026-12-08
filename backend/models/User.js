import mongoose from 'mongoose'
import bcrypt from "bcrypt"
const userSchema = new mongoose.Schema({
     username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,  
        required: true,
        minlength: 8
    }

})
//password hashing starts here
//pre means before
//save tells mongoose to save the document
//takes time throw an async on there
userSchema.pre("save", async function () {
    //checks if the password has been modified
    //isModified() checks if it has been modified since its been created
    //teh return stops the if statement if the password hasent been changed
     if (!this.isModified("password")) return;
     //this hashes the password 
     //salt round 10 means run it 10 times
     this.password = await bcrypt.hash(this.password, 10);
     });
     //.methods lets you create custom methods
     //enteredPassword is the parameter for this method
     //bcrypt.compare compares the password the user just entered enteredPassword
     //and the hashed password thats been sotred

     userSchema.methods.matchPassword = function (enteredPassword) {
        //returns boolean. if the password matches or not
         return bcrypt.compare(enteredPassword, this.password);
         };

const User = mongoose.model("User", userSchema)

export default User