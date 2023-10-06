import {FactoryProvider, ModuleMetadata} from "@nestjs/common";
import {AuthModuleOptions} from "@core/security/auth/authOptions.type";

export type SecurityModuleOptions = {
    authOptions: AuthModuleOptions
}

export type SecurityModuleOptionsAsync = Pick<ModuleMetadata, 'imports'> & Pick<FactoryProvider<SecurityModuleOptions>, 'useFactory' | 'inject'>