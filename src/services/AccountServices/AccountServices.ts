import AccountModel from "../../models/AccountModels/accountsModel";
import { AccountDocuments } from "../../models/AccountModels/accountsModel";
import { AccountSchema } from "../../schema/AccountSchema/AcountSchema";
import { signRefreshToken, signAccessToken } from "../../utils/token";



export const register = async (data: unknown): Promise<AccountDocuments> =>{
  //validate the input of zod///
  const validate = AccountSchema.safeParse(data);
  if (!validate.success){
    throw new Error(`input error ${JSON.stringify(validate.error.format())}`);
  }

  const {username, password, role} = validate.data;

 const existingAccount = await AccountModel.findOne({ username });
if (existingAccount) {
  throw new Error("Username already exists!");
}

  const newAccount = new AccountModel({username, password, role})
  await newAccount.save()
  return newAccount;
}

export const login = async (data: unknown): Promise<{
  account: AccountDocuments;
  signAccessToken: string;
  signRefreshToken: string;
}> => {
  const validateLogin = AccountSchema.safeParse(data);
  if (!validateLogin.success) {
    throw new Error(`Login validation error: ${JSON.stringify(validateLogin.error.format())}`);
  }

  const { username, password, role } = validateLogin.data;

  const account = await AccountModel.findOne({ username });
  if (!account) {
    throw new Error("Username not found!");
  }

  const passwordIsValid = await account.passwordChecker(password);
  if (!passwordIsValid) {
    throw new Error("Invalid password!");
  }

const accessToken = signAccessToken({ id: account._id.toString(), role });
const refreshToken = signRefreshToken({ id: account._id.toString(), role });


  return {
    account,
    signAccessToken: accessToken,
    signRefreshToken: refreshToken,
  };
};