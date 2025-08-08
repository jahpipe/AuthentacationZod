import mongoose, {Schema, Document, Model} from "mongoose";
import bcrypt from "bcrypt";
import { AccountInput } from "../../schema/AccountSchema/AcountSchema";

export interface AccountDocuments extends AccountInput, Document {
    _id: string
    passwordChecker(passwordValidator: string): Promise<boolean>
}

//Account Schema design//
const AccountSchema = new Schema({
    username: {type: String, required: true},
    password: {type: String, required: true},
    role: {type: String, required: true, enum:['admin', 'users']}
}, {
    toJSON: {
        transform: (_doc, ret: any) =>{
            delete ret.password
            return ret
        }
    }
})

//hashing befor saving the password///

AccountSchema.pre<AccountDocuments>('save', async function (next) {
    if (!this.isModified('password')) return next()
        
        try{
            const Salt = await bcrypt.genSalt(10);
            this.password = await bcrypt.hash(this.password as string, Salt)
            next()
        }catch(error: any){
            return next(error);
        }
})

//password checker if is valid//

AccountSchema.methods.passwordChecker = async function (passwordValidator: string): Promise<boolean> {
    return bcrypt.compare(passwordValidator, this.password);
}

export const AccountModel: Model<AccountDocuments> = mongoose.model<AccountDocuments>(
    "Accounts",
    AccountSchema
)

export default AccountModel

