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
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const jwt_auth_guard_1 = require("./security/auth/jwt-auth.guard");
const prisma_service_1 = require("./prisma.service");
const privileges_guard_1 = require("./security/auth/privileges/privileges.guard");
const throttler_1 = require("@nestjs/throttler");
const logging_interceptor_1 = require("./logging/logging.interceptor");
const logging_module_1 = require("./logging/logging.module");
const security_module_1 = require("./security/security.module");
const ip_guard_1 = require("./security/filters/ip/ip.guard");
const user_agent_guard_1 = require("./security/filters/user-agent/user-agent.guard");
const exception_module_1 = require("./exception/exception.module");
const all_exceptions_filter_1 = require("./exception/all-exceptions.filter");
const game_module_1 = require("./game/game.module");
let AppModule = (exports.AppModule = class AppModule {});
exports.AppModule = AppModule = __decorate(
	[
		(0, common_1.Module)({
			imports: [
				config_1.ConfigModule.forRoot({ isGlobal: true }),
				throttler_1.ThrottlerModule.forRootAsync({
					imports: [config_1.ConfigModule],
					useFactory: (configService) => ({
						ttl: configService.get("THROTTLE_TTL"),
						limit: configService.get("THROTTLE_LIMIT"),
					}),
					inject: [config_1.ConfigService],
				}),
				security_module_1.SecurityModule,
				logging_module_1.LoggingModule,
				exception_module_1.ExceptionModule,
				game_module_1.GameModule,
			],
			controllers: [],
			providers: [
				{
					provide: core_1.APP_GUARD,
					useClass: jwt_auth_guard_1.JwtAuthGuard,
				},
				{
					provide: core_1.APP_GUARD,
					useClass: privileges_guard_1.PrivilegesGuard,
				},
				{
					provide: core_1.APP_GUARD,
					useClass: ip_guard_1.IpGuard,
				},
				{
					provide: core_1.APP_GUARD,
					useClass: user_agent_guard_1.UserAgentGuard,
				},
				{
					provide: core_1.APP_GUARD,
					useClass: throttler_1.ThrottlerGuard,
				},
				{
					provide: core_1.APP_INTERCEPTOR,
					useClass: logging_interceptor_1.LoggingInterceptor,
				},
				{
					provide: core_1.APP_FILTER,
					useClass: all_exceptions_filter_1.AllExceptionsFiler,
				},
				prisma_service_1.PrismaService,
			],
			exports: [prisma_service_1.PrismaService],
		}),
	],
	AppModule,
);
//# sourceMappingURL=app.module.js.map
