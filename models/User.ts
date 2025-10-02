import mongoose, { Document, Schema } from 'mongoose'

// Define the User interface
export interface IUser extends Document {
  name: string
  email: string
  password: string
  googleId?: string
  createdAt: Date
  updatedAt: Date
  comparePassword(candidatePassword: string): Promise<boolean>
}

// Create the User schema
const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [50, 'Name cannot be more than 50 characters']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please enter a valid email'
      ]
    },
    password: {
      type: String,
      required: function() {
        return !this.googleId // Only required if not a Google user
      },
      minlength: [6, 'Password must be at least 6 characters']
    },
    googleId: {
      type: String,
      unique: true,
      sparse: true // Allows multiple null values
    }
  },
  {
    timestamps: true // This adds createdAt and updatedAt automatically
  }
)

// Create the model
const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema)

export default User
