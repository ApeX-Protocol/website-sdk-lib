"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApeXPointMultiCall = exports.ApeXPointContract = void 0;
const abi_1 = require("../../abi");
const tool_1 = require("../tool");
const ConnectInfo_1 = require("../../ConnectInfo");
const BaseAbi_1 = require("./BaseAbi");
const mulcall_1 = require("../../mulcall");
// codegen for src/sdk/abi/ApeXPoint.json time 2025-12-11T03:40:28.343Z
let ApeXPointContract = class ApeXPointContract extends BaseAbi_1.BaseAbi {
    constructor(connectInfo) {
        super(connectInfo, connectInfo.addressInfo.apexPoint, abi_1.ApeXPoint);
        this.multicall = new ApeXPointMultiCall(new mulcall_1.MulContract(connectInfo.addressInfo.apexPoint, abi_1.ApeXPoint));
    }
    // adminWithdraw(address, address, uint256) nonpayable returns()
    adminWithdraw(token_, to, amount) {
        return this.connectInfo.tx().sendContractTransaction(this.contract, 'adminWithdraw', [token_, to, amount], {
            value: undefined,
        });
    }
    // batchWithdraw(uint256[], address[], uint256[], bytes[]) nonpayable returns()
    batchWithdraw(_id, _user, _amount, _signature) {
        // tslint:disable-next-line:max-line-length
        return this.connectInfo.tx().sendContractTransaction(this.contract, 'batchWithdraw', [_id, _user, _amount, _signature], {
            value: undefined,
        });
    }
    // renounceOwnership() nonpayable returns()
    renounceOwnership() {
        return this.connectInfo.tx().sendContractTransaction(this.contract, 'renounceOwnership', [], {
            value: undefined,
        });
    }
    // setRecover(address, bool) nonpayable returns()
    setRecover(recover_, state_) {
        return this.connectInfo.tx().sendContractTransaction(this.contract, 'setRecover', [recover_, state_], {
            value: undefined,
        });
    }
    // setToken(address) nonpayable returns()
    setToken(token_) {
        return this.connectInfo.tx().sendContractTransaction(this.contract, 'setToken', [token_], {
            value: undefined,
        });
    }
    // transferOwnership(address) nonpayable returns()
    transferOwnership(newOwner) {
        return this.connectInfo.tx().sendContractTransaction(this.contract, 'transferOwnership', [newOwner], {
            value: undefined,
        });
    }
    // withdraw(uint256, address, uint256, bytes) nonpayable returns()
    withdraw(id, user, amount, signature) {
        return this.connectInfo.tx().sendContractTransaction(this.contract, 'withdraw', [id, user, amount, signature], {
            value: undefined,
        });
    }
    // GET mintIdMap(uint256) view returns(bool)
    async mintIdMap(anonymous0) {
        const res = await this.connectInfo.multiCall().singleCall({
            data: this.multicall.mintIdMap(anonymous0),
        });
        return res.data;
    }
    // GET owner() view returns(address)
    async owner() {
        const res = await this.connectInfo.multiCall().singleCall({
            data: this.multicall.owner(),
        });
        return res.data;
    }
    // GET recoverList(address) view returns(bool)
    async recoverList(anonymous0) {
        const res = await this.connectInfo.multiCall().singleCall({
            data: this.multicall.recoverList(anonymous0),
        });
        return res.data;
    }
    // GET token() view returns(address)
    async token() {
        const res = await this.connectInfo.multiCall().singleCall({
            data: this.multicall.token(),
        });
        return res.data;
    }
    // GET verifySignature(uint256, address, uint256, bytes) view returns(bool)
    async verifySignature(id, user, amount, signature) {
        const res = await this.connectInfo.multiCall().singleCall({
            data: this.multicall.verifySignature(id, user, amount, signature),
        });
        return res.data;
    }
};
__decorate([
    (0, tool_1.EnableLogs)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], ApeXPointContract.prototype, "adminWithdraw", null);
__decorate([
    (0, tool_1.EnableLogs)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Array, Array, Array]),
    __metadata("design:returntype", Promise)
], ApeXPointContract.prototype, "batchWithdraw", null);
__decorate([
    (0, tool_1.EnableLogs)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ApeXPointContract.prototype, "renounceOwnership", null);
__decorate([
    (0, tool_1.EnableLogs)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Boolean]),
    __metadata("design:returntype", Promise)
], ApeXPointContract.prototype, "setRecover", null);
__decorate([
    (0, tool_1.EnableLogs)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ApeXPointContract.prototype, "setToken", null);
__decorate([
    (0, tool_1.EnableLogs)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ApeXPointContract.prototype, "transferOwnership", null);
__decorate([
    (0, tool_1.EnableLogs)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], ApeXPointContract.prototype, "withdraw", null);
ApeXPointContract = __decorate([
    (0, tool_1.CacheKey)('ApeXPointContract'),
    __metadata("design:paramtypes", [ConnectInfo_1.ConnectInfo])
], ApeXPointContract);
exports.ApeXPointContract = ApeXPointContract;
class ApeXPointMultiCall {
    constructor(mulContract) {
        this.mulContract = mulContract;
    }
    // mintIdMap(uint256) view returns(bool)
    mintIdMap(anonymous0) {
        return this.mulContract.mintIdMap(anonymous0);
    }
    // owner() view returns(address)
    owner() {
        return this.mulContract.owner();
    }
    // recoverList(address) view returns(bool)
    recoverList(anonymous0) {
        return this.mulContract.recoverList(anonymous0);
    }
    // token() view returns(address)
    token() {
        return this.mulContract.token();
    }
    // verifySignature(uint256, address, uint256, bytes) view returns(bool)
    verifySignature(id, user, amount, signature) {
        return this.mulContract.verifySignature(id, user, amount, signature);
    }
}
exports.ApeXPointMultiCall = ApeXPointMultiCall;
