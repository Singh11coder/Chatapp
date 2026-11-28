import { StatusCodes } from "http-status-codes";
import { buildFailureResponse } from "../shared/utils/buildFailureResponse";

const errorMiddleware = (error, req, res, next) => {
   const errMessage = error.message;
   const errName = error.name;
   const errStatus = error.statusCode || StatusCode.INTERNAL_SERVER_ERROR;

   if(errName === "TokenExpiredError" || errName === "JsonWebTokenError" || errName === "NotBeforeError") {
    return buildFailureResponse(res, "Refresh token expired", StatusCodes.UNAUTHORIZED);
   }

   return buildFailureResponse(res, errMessage, errStatus);
   
}

export default errorMiddleware;