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
Object.defineProperty(exports, "__esModule", { value: true });
exports.IpModule = void 0;
const common_1 = require("@nestjs/common");
const ip_service_1 = require("./ip.service");
const prisma_service_1 = require("../../../prisma.service");
const ip_guard_1 = require("./ip.guard");
let IpModule = (exports.IpModule = class IpModule {});
exports.IpModule = IpModule = __decorate(
	[
		(0, common_1.Module)({
			providers: [
				ip_service_1.IpService,
				ip_guard_1.IpGuard,
				prisma_service_1.PrismaService,
			],
			exports: [ip_service_1.IpService, ip_guard_1.IpGuard],
		}),
	],
	IpModule,
);
//# sourceMappingURL=ip.module.js.map
