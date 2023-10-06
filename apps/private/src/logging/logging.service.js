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
exports.LoggingService = void 0;
const common_1 = require("@nestjs/common");
const logs_service_1 = require("./logs/logs.service");
let LoggingService = (exports.LoggingService = class LoggingService {
	constructor(logsService) {
		this.logsService = logsService;
	}
	async log(request, response, data, timeToHandle) {
		const prismaRequest = await this.logsService.createRequest(
			request.ip,
			request.get("user-agent"),
			request.method,
			request.url,
			JSON.stringify(request.query),
			JSON.stringify(request.headers),
			JSON.stringify(request.body),
			JSON.stringify(request.cookies),
		);
		const prismaResponse = await this.logsService.createResponse(
			response.statusCode,
			JSON.stringify(response.getHeaders()),
			JSON.stringify(data),
			timeToHandle,
		);
		await this.logsService.createLog(request.ip, prismaRequest, prismaResponse);
		console.log(
			`[Logging] ${request.ip} | ${request.method}  ${
				request.url
			}  (${request.get("user-agent")}) ${
				request.statusCode
			} - ${timeToHandle}ms`,
		);
	}
});
exports.LoggingService = LoggingService = __decorate(
	[
		(0, common_1.Injectable)(),
		__metadata("design:paramtypes", [logs_service_1.LogsService]),
	],
	LoggingService,
);
//# sourceMappingURL=logging.service.js.map
