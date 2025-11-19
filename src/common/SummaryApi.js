export const baseURL = "http://localhost:5002";

const SummaryApi ={
   forgot_password:{
    url : '/api/user/forgot-password',
    method : 'put'
   },
   forgot_password_verification_otp:{
      url : "/api/user/verify-forgot-otp",
      method : "put"
   },
   forgot_password_reset:{
      url : "/api/user/reset-password",
      method: "put"
   },
   refreshToken:{
      url : "/api/user/refresh-token",
      method:"post"
   },
   userDetails : {
        url : "/api/user/user-details",
        method : "get"
    }
}

export default SummaryApi;