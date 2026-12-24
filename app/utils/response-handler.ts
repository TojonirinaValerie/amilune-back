import { Response } from "express";
import { ApiResponse } from "@/interfaces/api-response";

class ResponseHandler {
  private res: Response;

  constructor(res: Response) {
    this.res = res;
  }

  sendResponse({
    success = true,
    message = "",
    data = null,
    statusCode = 200,
  }: ApiResponse<any>) {
    return this.res.status(statusCode).json({ success, message, data });
  }

  badRequest = (message?: string, data?: any): Response => {
    return this.sendResponse({
      success: false,
      message: message || "Bad Request",
      data: data || null,
      statusCode: 400,
    });
  };

  createSuccess(message?: string, data?: any) {
    return this.sendResponse({
      success: true,
      message: message || "Creation Successfully",
      data: data || undefined,
      statusCode: 201,
    });
  }

  successResponse(message: string = "Request successfully", data?: any) {
    return this.sendResponse({
      success: true,
      message: message,
      data: data || undefined,
      statusCode: 200,
    });
  }

  notFound(message: string = "NotFound", data?: any){
    return this.sendResponse({
      success: false,
      message: message,
      data: data || undefined,
      statusCode: 404,
    });
  }
}

export default ResponseHandler;
