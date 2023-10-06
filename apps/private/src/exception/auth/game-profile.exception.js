Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthGameProfileException = void 0;
const common_1 = require("@nestjs/common");
class AuthGameProfileException extends common_1.HttpException {
	constructor(message) {
		super(message, common_1.HttpStatus.UNAUTHORIZED);
	}
}
exports.AuthGameProfileException = AuthGameProfileException;
//# sourceMappingURL=game-profile.exception.js.map
