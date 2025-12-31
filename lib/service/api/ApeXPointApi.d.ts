import { BaseApi } from "./BaseApi";
import { TransactionEvent } from "../vo";
import { ConnectInfo } from "../../ConnectInfo";
import { ApexPointOrders } from "./gql";
export declare class ApeXPointApi {
    baseApi: BaseApi;
    constructor();
    claim(connect: ConnectInfo, id: string, amount: string, signature: string): Promise<TransactionEvent>;
    orders(privateApi: any, accountId: string, ethAddress: string, start: number | string, size: number | string): Promise<{
        totalSize: number;
        list: ApexPointOrders[];
    }>;
}
