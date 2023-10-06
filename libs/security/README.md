# Security Library
- The Security library provides authentication and security filter features for your application. This library allows you to secure your routes and manage authentication in a simple and effective manner.


### Usage
Import the SecurityModule into your application.

In your app.module.ts file:
```ts
import { Module } from '@nestjs/common';
import { SecurityModule } from '@your-package-name/nestjs-security';

@Module({
    imports: [
        // ...
        SecurityModule,
        // ...
    ],
    providers: [
        {
            provide: APP_GUARD,
            useClass: JwtAuthGuard,
        },
        {
            provide: APP_GUARD,
            useClass: PrivilegesGuard,
        },
        {
            provide: APP_GUARD,
            useClass: IpGuard,
        },
        {
            provide: APP_GUARD,
            useClass: UserAgentGuard,
        },
    ],
    // ...
})
export class AppModule {}
```

### Environment
Make sure to set the ```JWT_SECRET``` and ```JWT_EXPIRE``` environment variables in your .env file or your environment.

### Features

The Security library includes the following features:

- JWT Authentication: Secure your routes using JSON Web Token (JWT) authentication. JWT tokens are generated during authentication and can be used to authorize access to protected resources.

- Security Filters: Use security filters to control access to your routes based on roles, permissions, IP addresses, and user agents.

- **@Public** Decorator: Use the **@Public** decorator to disable security for specific routes.

- **HasPrivileges** Decorator: Use the **@HasPrivileges** decorator to specify a specific role for a route.

#### -  Example Usage
```ts
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard, Public, HasPrivileges } from '@your-package-name/nestjs-security';

@Controller('app')
export class AppController {
  @Public()
  @Get('unprotected')
  getUnprotectedData() {
    // This route is not protected and can be accessed without authentication
    return 'Unprotected data';
  }

  @Get('protected')
  getProtectedData() {
    return 'This is protected data!';
  }

  @HasPrivileges('admin')
  @Get('admin')
  getAdminData() {
    // This route is accessible only to users with the 'admin' role
    return 'Admin data';
  }
}
```