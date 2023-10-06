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
exports.AzuriomService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let AzuriomService = (exports.AzuriomService = class AzuriomService {
	constructor(configService) {
		this.configService = configService;
	}
	async validate(username, uuid, accessToken) {
		try {
			const response = await fetch(
				`${this.configService.get("AZURIOM_URL")}/api/auth/verify`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ access_token: accessToken }),
				},
			);
			const data = await response.json();
			if (!response.ok || data.status === "error") return false;
			const azUser = data;
			return !(
				!(azUser.username === username) ||
				!(azUser.uuid === uuid.replace(/-/g, ""))
			);
		} catch (e) {
			console.error(e);
			return false;
		}
	}
});
exports.AzuriomService = AzuriomService = __decorate(
	[
		(0, common_1.Injectable)(),
		__metadata("design:paramtypes", [config_1.ConfigService]),
	],
	AzuriomService,
);
//# sourceMappingURL=azuriom.service.js.map
