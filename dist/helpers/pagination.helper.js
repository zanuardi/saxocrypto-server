"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pagination = exports.PaginationOptions = exports.createPaginationOptions = void 0;
const createPaginationOptions = (req) => {
    let page = req.query.page;
    let limit = req.query.limit;
    const pagination = new PaginationOptions();
    if (!page || page <= 0) {
        page = 1;
    }
    if (!limit) {
        limit = 20;
    }
    pagination.page = page;
    pagination.limit = limit;
    pagination.queryPage = (page - 1) * limit;
    return pagination;
};
exports.createPaginationOptions = createPaginationOptions;
class PaginationOptions {
}
exports.PaginationOptions = PaginationOptions;
class Pagination {
    constructor(results, total, pagination) {
        this.page = Number(pagination.page);
        this.limit = Number(pagination.limit);
        this.total = total;
        this.totalPage = Math.ceil(total / pagination.limit);
        this.data = results;
    }
}
exports.Pagination = Pagination;
//# sourceMappingURL=pagination.helper.js.map