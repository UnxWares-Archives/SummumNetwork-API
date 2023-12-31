import { ConfigurableModuleBuilder } from "@nestjs/common";
import { DatabaseModuleOptions } from "./database.module";

export const {
	ConfigurableModuleClass: DatabaseModuleClass,
	MODULE_OPTIONS_TOKEN: DATABASE_OPTIONS_TOKEN,
} = new ConfigurableModuleBuilder<DatabaseModuleOptions>()
	.setClassMethodName("forRoot")
	.setExtras(
		{
			isGlobal: false,
		},
		(definition, extras) => ({ ...definition, global: extras.isGlobal }),
	)
	.build();
