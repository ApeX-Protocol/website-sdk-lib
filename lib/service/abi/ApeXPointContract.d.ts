import { ConnectInfo } from '../../ConnectInfo';
import { BaseAbi } from "./BaseAbi";
import { TransactionEvent } from "../vo";
import { ContractCall, MulContract } from "../../mulcall";
export declare class ApeXPointContract extends BaseAbi {
    multicall: ApeXPointMultiCall;
    constructor(connectInfo: ConnectInfo);
    adminWithdraw(token_: string, to: string, amount: string): Promise<TransactionEvent>;
    batchWithdraw(_id: string[], _user: string[], _amount: string[], _signature: string[]): Promise<TransactionEvent>;
    renounceOwnership(): Promise<TransactionEvent>;
    setRecover(recover_: string, state_: boolean): Promise<TransactionEvent>;
    setToken(token_: string): Promise<TransactionEvent>;
    transferOwnership(newOwner: string): Promise<TransactionEvent>;
    withdraw(id: string, user: string, amount: string, signature: string): Promise<TransactionEvent>;
    mintIdMap(anonymous0: string): Promise<boolean>;
    owner(): Promise<string>;
    recoverList(anonymous0: string): Promise<boolean>;
    token(): Promise<string>;
    verifySignature(id: string, user: string, amount: string, signature: string): Promise<boolean>;
}
export declare class ApeXPointMultiCall {
    private mulContract;
    constructor(mulContract: MulContract);
    mintIdMap(anonymous0: string): ContractCall;
    owner(): ContractCall;
    recoverList(anonymous0: string): ContractCall;
    token(): ContractCall;
    verifySignature(id: string, user: string, amount: string, signature: string): ContractCall;
}
