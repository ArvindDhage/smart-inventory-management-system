import type { AxiosResponse } from "axios";
import type { SigninUserResponse } from "../types/Users";
import axios from "axios";
import { config } from "../utils/config";

export function userSigin(email:string,password:string):Promise<AxiosResponse<SigninUserResponse>>{
    const URL = config.BASE_URL;
    const body = {email,password}
    return axios.post(URL,body)
}