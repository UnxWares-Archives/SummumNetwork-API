import { Module } from "@nestjs/common";
import { AzuriomService } from "./azuriom.service";

@Module({
	providers: [AzuriomService],
	exports: [AzuriomService],
})
export class AzuriomModule {}
