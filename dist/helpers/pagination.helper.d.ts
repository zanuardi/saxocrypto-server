export declare const createPaginationOptions: (req: any) => PaginationOptions;
export declare class PaginationOptions {
    page: number;
    limit: number;
    queryPage: number;
    data: any;
}
export declare class Pagination {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
    data: any;
    constructor(results: any, total: number, pagination: PaginationOptions);
}
