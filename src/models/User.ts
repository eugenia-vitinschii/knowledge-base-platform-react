import mongoose, { Schema, Document, Model } from "mongoose";
import { Role } from "@/src/shared/enums/role.enum.js";
import { Position, Location, Gender } from "@/src/shared/enums/user.enums";
import { Visibility } from "@/src/shared/enums/visibility.enums.js";

export interface IUser extends Document {
   name: string
   email: string
   password: string
   role: Role

   position: Position
   location: Location
   phone: string

   gender: Gender
   bio: string

   birthDate: Date
   hiredDate: Date

   visibility: {
      phone: Visibility
      birthDate: Visibility
   }

}

const UserSchema = new Schema<IUser>({
   name: { type: String, required: true },
   email: { type: String, required: true, unique: true },
   password: { type: String, required: true },
   role: {
      type: String,
      enum: Object.values(Role),
      default: Role.VIEWER,
   },
   position: { type: String, enum: Object.values(Position), default: Position.OTHER },
   location: { type: String, enum: Object.values(Location), default: Location.REMOTE },
   phone: { type: String },

   gender: { type: String, enum: Object.values(Gender), default: Gender.OTHER },
   bio: { type: String, maxlength: 500 },

   birthDate: { type: Date },
   hiredDate: { type: Date },

   visibility: {
      phone: {
         type: String,
         enum: Object.values(Visibility),
         default: Visibility.PRIVATE
      },
      birthDate: {
         type: String,
         enum: Object.values(Visibility),
         default: Visibility.PRIVATE
      }
   }

}, { timestamps: true })

UserSchema.set("toJSON", {
   transform: (_doc, ret: Record<string, any>) => {
      ret.id = ret._id.toString();
      delete ret._id;
      delete ret.__v;
   }
})

export const UserModel: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", UserSchema)