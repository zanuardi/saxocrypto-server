import { Pagination, PaginationOptions } from './pagination.helper';
export declare class Response {
    message: string;
    data: any;
    constructor(message: string, data: any);
}
export declare const response: (message: string, data?: any) => Response;
export declare const responsePage: (results: any[], total: number, paginationOptions: PaginationOptions) => Pagination;
export declare const responseError: (message: string, code?: number) => Promise<never>;
export declare const HTTP_BAD_REQUEST = 400;
export declare const HTTP_UNAUTHORIZED = 403;
export declare const HTTP_NOT_FOUND = 404;
export declare const HTTP_UNPROCESSIBLE = 422;
