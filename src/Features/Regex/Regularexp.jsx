export const Username=(name)=>{
    let namepattern=/^[A-Za-z]{3,8}$/
    return namepattern.test(name)
}
export const Useremail=(email)=>{
    let emailpattern=/^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/
    return emailpattern.test(email)
}
export const Userpass=(pass)=>{
    let passpattern=/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/
    return passpattern.test(pass)
}
export const Usermobile=(mobile)=>{
    let mobilepattern=/^[6-9][0-9]{9}$/
    return mobilepattern.test(mobile)
}