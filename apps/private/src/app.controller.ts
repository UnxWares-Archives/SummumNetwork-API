import {Controller, Get} from "@nestjs/common";

@Controller()
export class AppController {

    @Get()
    appManifest(): Record<string, string | object> {
        return {
            name: "SummumNetwork Private API",
            version: process.env.npm_package_version,
            description: "The SummumNetwork Private API is a secure and exclusive interface, enabling authorized developers to programmatically interact with SummumNetwork's data and services.",
            launch_path: "/",
            authentication: {
                required: true,
                type: "CREDENTIALS"
            },
            default_locale: "fr"
        }
    }
}