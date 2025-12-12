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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApeXPointApi = void 0;
const tool_1 = require("../tool");
const BaseApi_1 = require("./BaseApi");
const bignumber_js_1 = __importDefault(require("bignumber.js"));
const ApeXPointContract_1 = require("../abi/ApeXPointContract");
let ApeXPointApi = class ApeXPointApi {
    constructor() {
        this.baseApi = BaseApi_1.BASE_API;
    }
    // tslint:disable-next-line:max-line-length
    async claim(connect, id, amount, signature) {
        const apeXPointContract = connect.create(ApeXPointContract_1.ApeXPointContract);
        const result = await apeXPointContract.mintIdMap(id);
        if (result) {
            // 重复领取
            throw new Error('The reward has been claimed');
        }
        return apeXPointContract.withdraw(id, connect.account, new bignumber_js_1.default(amount).multipliedBy(1e18).toFixed(0), signature);
    }
    // tslint:disable-next-line:max-line-length
    async orders(privateApi, accountId, ethAddress, start, size) {
        const resp = (await privateApi.get('/api/v3/reward/omega-reward-history', {
            accountId,
            ethAddress,
            start,
            size,
        }));
        const orders = (0, tool_1.getValue)(resp, 'data.data.list', []);
        const connect = this.baseApi.arbiConnectInfo();
        const apeXPointContract = connect.create(ApeXPointContract_1.ApeXPointContract);
        const results = await connect.multiCall()
            .call(...orders.map(it => {
            return {
                mint: apeXPointContract.multicall.mintIdMap(it.createdTime)
            };
        }));
        return {
            list: orders.map((it, index) => {
                const mintInfo = results[index].mint || false;
                return {
                    ...it,
                    canWithdraw: !mintInfo,
                };
            }),
            totalSize: (0, tool_1.getValue)(resp, 'data.data.totalSize', 0),
        };
    }
};
ApeXPointApi = __decorate([
    (0, tool_1.CacheKey)("ApeXPointApi"),
    __metadata("design:paramtypes", [])
], ApeXPointApi);
exports.ApeXPointApi = ApeXPointApi;
