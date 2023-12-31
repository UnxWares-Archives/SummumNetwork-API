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
exports.AllExceptionsFiler = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const logging_service_1 = require("../logging/logging.service");
let AllExceptionsFiler =
	(exports.AllExceptionsFiler = class AllExceptionsFiler {
		constructor(httpAdapterHost, loggingService) {
			this.httpAdapterHost = httpAdapterHost;
			this.loggingService = loggingService;
		}
		async catch(exception, host) {
			const request = host.switchToHttp().getRequest();
			const response = host.switchToHttp().getResponse();
			const httpStatus =
				exception instanceof common_1.HttpException
					? exception.getStatus()
					: common_1.HttpStatus.INTERNAL_SERVER_ERROR;
			response.statusCode = httpStatus;
			const responseBody = {
				error: exception.message,
				statusCode: httpStatus,
				timestamp: new Date().toISOString(),
				path: request.url,
			};
			await this.loggingService.log(request, response, responseBody, 0);
			this.httpAdapterHost.httpAdapter.reply(
				response,
				responseBody,
				httpStatus,
			);
		}
	});
exports.AllExceptionsFiler = AllExceptionsFiler = __decorate(
	[
		(0, common_1.Catch)(),
		__metadata("design:paramtypes", [
			core_1.HttpAdapterHost,
			logging_service_1.LoggingService,
		]),
	],
	AllExceptionsFiler,
);
//# sourceMappingURL=all-exceptions.filter.js.map
