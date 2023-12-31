Object.defineProperty(exports, "__esModule", { value: true });
exports.Payload = void 0;
const common_1 = require("@nestjs/common");
exports.Payload = (0, common_1.createParamDecorator)((data, ctx) => {
	const request = ctx.switchToHttp().getRequest();
	return request.user;
});
//# sourceMappingURL=payload.decorator.js.map
