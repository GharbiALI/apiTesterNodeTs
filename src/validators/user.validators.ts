import validator from "validator";

export const validateEmail=(email : string) =>{
      return validator.isEmail(email)

}

export const validateName=(name:string)=>{
    
    return !validator.isEmpty(name) && validator.isAlpha(name) && 
    name.length > 2
}


export const validateID = (id:string)=>{

    return validator.isInt(id)
}
