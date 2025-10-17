"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HTTP_UNPROCESSIBLE = exports.HTTP_NOT_FOUND = exports.HTTP_UNAUTHORIZED = exports.HTTP_BAD_REQUEST = exports.responseError = exports.responsePage = exports.response = exports.Response = void 0;
const common_1 = require("@nestjs/common");
const pagination_helper_1 = require("./pagination.helper");
class Response {
    constructor(message, data) {
        this.message = message;
        this.data = data;
    }
}
exports.Response = Response;
const response = (message, data = null) => new Response(message, data);
exports.response = response;
const responsePage = (results, total, paginationOptions) => {
    return new pagination_helper_1.Pagination(results, total, paginationOptions);
};
exports.responsePage = responsePage;
const responseError = (message, code = 400) => {
    return Promise.reject(new common_1.HttpException({ message: message }, code));
};
exports.responseError = responseError;
exports.HTTP_BAD_REQUEST = 400;
exports.HTTP_UNAUTHORIZED = 403;
exports.HTTP_NOT_FOUND = 404;
exports.HTTP_UNPROCESSIBLE = 422;
//# sourceMappingURL=response.helper.js.map