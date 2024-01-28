import { Controller, Get } from "@nestjs/common";

@Controller()
export class AppController {

  @Get()
  appManifest(): Record<string, string | object> {
    return {
      name: "SummumNetwork Public API",
      version: process.env.npm_package_version ?? "N/A",
      description: "The SummumNetwork Public API is an open and accessible interface, allowing authorized developers to programmatically interact with SummumNetwork's data and services. This public API provides a seamless solution for accessing the features offered by SummumNetwork, while maintaining the necessary security and accessibility to support a diverse range of applications and projects.",
      launchPath: "/",
      authentication: {
        required: false
      },
      defaultLocale: "fr",
    }
  }
}
