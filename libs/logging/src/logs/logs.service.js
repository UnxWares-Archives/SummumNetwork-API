var __decorate =
	(this && this.__decorate) ||
	function (decorators, target, key, desc) {
		var c = arguments.length,
			r =
				c < 3
					? target
					: desc === null
					? (desc = Object.getOwnPropertyDescriptor(target, key))
					: desc,
			d;
		if (typeof Reflect === "object" && typeof Reflect.decorate === "function")
			r = Reflect.decorate(decorators, target, key, desc);
		else
			for (var i = decorators.length - 1; i >= 0; i--)
				if ((d = decorators[i]))
					r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
		return c > 3 && r && Object.defineProperty(target, key, r), r;
	};
var __metadata =
	(this && this.__metadata) ||
	function (k, v) {
		if (typeof Reflect === "object" && typeof Reflect.metadata === "function")
			return Reflect.metadata(k, v);
	};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
let LogsService = (exports.LogsService = class LogsService {
	constructor(prismaService) {
		this.prismaService = prismaService;
	}
	async createLog(ip, request, response) {
		await this.prismaService.log.create({
			data: {
				ip,
				request: { connect: { id: request.id } },
				response: { connect: { id: response.id } },
			},
		});
	}
	async createRequest(
		ipAddress,
		agent,
		method,
		url,
		queryParameters,
		requestHeaders,
		requestBody,
		requestCookies,
	) {
		return this.prismaService.loggedRequest.create({
			data: {
				ipAddress,
				agent,
				method,
				url,
				queryParameters,
				requestHeaders,
				requestBody,
				requestCookies,
			},
		});
	}
	async createResponse(
		responseStatusCode,
		responseHeaders,
		responseBody,
		responseTime,
	) {
		return this.prismaService.loggedResponse.create({
			data: {
				responseStatusCode,
				responseHeaders,
				responseBody,
				responseTime,
			},
		});
	}
});
exports.LogsService = LogsService = __decorate(
	[
		(0, common_1.Injectable)(),
		__metadata("design:paramtypes", [prisma_service_1.PrismaService]),
	],
	LogsService,
);
//# sourceMappingURL=logs.service.js.map
