import {FactoryProvider, ModuleMetadata} from "@nestjs/common";

export type AuthModuleOptions = {
    jwtSecret: string,
    jwtExpire: string
}

export type AuthModuleOptionsAsync = Pick<ModuleMetadata, 'imports'> & Pick<FactoryProvider<AuthModuleOptions>, 'useFactory' | 'inject'>