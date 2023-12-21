# Authentication Documentation

---
> **NOTE** Routes annotated with the auth type "Bearer" require the access token provided by the route "/auth/login" (see documentation)
>
> If authentication fails, the route will return error code 401 "Unauthorized"
---

## Endpoints

###### &rarr; **GET** `/auth/login`
Description : Authenticate application with credentials and returning access token

##### Body

```json
Content-Type : "application/json"

{
	"applicationId":"{your-app-id}",
	"applicationSecret":"{your-app-secret}"
}
```

##### Responses

- Code 201 : Authentication success
```json
Content-Type : "application/json"

{
	"accessToken": "{returned-token}"
}
```

- Code 401 : Authentication failed
```json
Content-Type : "application/json"

{
	"error": "Unauthorized",
	"statusCode": 401,
	"timestamp": "{current-timestamp}",
	"path": "/auth/login"
}
```
---

###### &rarr; **GET** `/auth/profile`
Description : Return profile of the current authenticated application

#### Auth Type : `Bearer`

##### Responses

- Code 200 : Success
```json
Content-Type : "application/json"

{
	"id": `{database-id}`,
	"applicationId": "{your-app-id}",
	"description": "{your-app-description}",
	"createdAt": "{timestamp-of-creation}",
	"privileges": [
                /* Example of privilege*/
		{
			"id": `{privilege-id}`,
			"name": "{privilege-name}",
			"createdAT": "{timestamp}"
		}
	]
}
```
