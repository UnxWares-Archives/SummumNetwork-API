import { Controller, Get } from "@nestjs/common";

@Controller()
export class AppController {
	@Get()
	appManifest(): Record<string, string | object> {
		return {
			name: "SummumNetwork Private API",
			version: process.env.npm_package_version ?? "N/A",
			description:
				"The SummumNetwork Private API is a secure and exclusive interface, enabling authorized developers to programmatically interact with SummumNetwork's data and services.",
			launchPath: "/",
			authentication: {
				required: true,
				type: "CREDENTIALS",
			},
			defaultLocale: "fr",
		};
	}
}
