# Game Sync Documentation

---
> **NOTE** Routes annotated with "Require Game Profile" require the application to have a valid profile created by the route "/game/sync" (see documentation)
---

## Endpoints

###### &rarr; **GET** `/game/sync`
Description : Return the current Sync Profile, or create it if it doesn't exist

##### Auth Type : `Bearer`
##### Required Privileges : [`game-sync`]

##### Responses

- Code 200 : Ok
```json
Content-Type : "application/json"

{
	"id": 843,
	"uuid": "eefaf2a0-dcfa-4dcd-b22e-84adbdcb4d5b",
	"applicationId": "a493ea7a-df6b-4526-a8be-9836201e4fee",
	"createdAT": "2023-11-17T19:15:39.033Z"
}
```

- Code 500 : Internal Server Error
```json
Content-Type : "application/json"

{
	"error": "Failed to create Game Sync Profile: Creation returned a null profile",
	"statusCode": 500,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync"
}
```
or
```json
Content-Type : "application/json"

{
	"error": "Failed to create Game Sync Profile: Creation returned a null profile",
	"statusCode": 500,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync"
}
```
---

###### &rarr; **DELETE** `/game/sync`
Description : Delete the current Sync Profile

##### Auth Type : `Bearer`
##### Required Privileges : [`game-sync`]

##### Responses

- Code 200 : Ok
```json
Content-Type : "application/json"

{
    "message": "Successfully deleted Game Sync Profile."
}
```

- Code 400 : Bad Request
```json
Content-Type : "application/json"

{
	"error": "No Game Sync Profile found for deletion.",
	"statusCode": 400,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync"
}
```

- Code 500 : Internal Server Error
```json
Content-Type : "application/json"

{
	"error": "Failed to delete Game Sync Profile: {error}",
	"statusCode": 500,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync"
}
```
---

## Repositories Endpoints

<table> 
<tr>
<td> Repository Name </td> <td> Accessor </td> <td> Include </td> <td> Data Format </td>
</tr>

<!-- Entries -->

<tr>

<td> areas </td> <td> id </td> <td> / </td>

<td>

<pre>
{
    "id": 1,
    "name": "Example", 
    "priority": 10,
    "time": 3600,
    "overrideTime": true,
    "weather": CLEAR,
    "overrideWeather": false,
    "flags": {
        BLOCK_PLACE: true
    },
    "dimension": {
        "namespace": "minecraft",
        "path": "overworld"
    },
    "aPosition": {
        "x": 1234,
        "y": 60,
        "z": 1234
    },
    "bPosition": {
        "x": 6835,
        "y": 89,
        "z": 7854
    }
}
</pre>

</td>

</tr>


<tr>

<td> spawns </td> <td> id </td> <td> / </td>

<td>

<pre>
{
    "id": 1,
    "dimension": {
        "namespace": "minecraft",
        "path": "overworld"
    },
    "position": {
        "x": 6835,
        "y": 89,
        "z": 7854
    },
    "rotation": {
        "yaw": -12,
        "pitch": 30
    }
}
</pre>

</td>

</tr>


<tr>

<td> warps </td> <td> id </td> <td> / </td>

<td>

<pre>
{
    "id": 23,
    "name": "Example Name",
    "dimension": {
        "namespace": "minecraft",
        "path": "overworld"
    },
    "position": {
        "x": 6835,
        "y": 89,
        "z": 7854
    },
    "rotation": {
        "yaw": 57,
        "pitch": 23
    }
}
</pre>

</td>

</tr>


<tr>

<td> afkLocations </td> <td> id </td> <td> / </td>

<td>

<pre>
{
    "id": 67,
    "dimension": {
        "namespace": "minecraft",
        "path": "overworld"
    },
    "position": {
        "x": 6835,
        "y": 89,
        "z": 7854
    },
    "rotation": {
        "yaw": 43,
        "pitch": 49
    }
}
</pre>

</td>

</tr>

</table>

### Examples
---

###### &rarr; **GET** `/game/sync/repositories/${Repository Name}`
Description : Return all entries from storage (Get All)

##### Auth Type : `Bearer`
##### Required Privileges : [`game-sync`]

##### Responses

- Code 200 : Ok
```json
Content-Type : "application/json"

[${Data Format}...]
```

- Code 404 : Not Found
```json
Content-Type : "application/json"

{
	"error": "Not Found",
	"statusCode": 404,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync/repositories/${Repository Name}"
}
```
- Code 401 : Unauthorized
```json
Content-Type : "application/json"

{
	"error": "Unable to retrieve Game Sync Profile",
	"statusCode": 401,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync/repositories/${Repository Name}"
}

```

---

###### &rarr; **GET** `/game/sync/repositories/${Repository Name}/${Accessor}`
Description : Return specific entry by Accessor from storage (Get by Accessor)

##### Auth Type : `Bearer`
##### Required Privileges : [`game-sync`]

##### Responses

- Code 200 : Ok
```json
Content-Type : "application/json"

${Data Format}
```

- Code 404 : Not Found
```json
Content-Type : "application/json"

{
	"error": "Not Found",
	"statusCode": 404,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync/repositories/${Repository Name}/${Accessor}"
}
```
- Code 401 : Unauthorized
```json
Content-Type : "application/json"

{
	"error": "Unable to retrieve Game Sync Profile",
	"statusCode": 401,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync/repositories/${Repository Name}/${Accessor}"
}

```

---

###### &rarr; **POST** `/game/sync/repositories/${Repository Name}`
Description : Create a new entry

##### Auth Type : `Bearer`
##### Required Privileges : [`game-sync`]

##### Body 

> **NOTE** Found Exclude Accessor from the body

```json
Content-Type : "application/json"

${Data Format} 
```

##### Responses

- Code 200 : Ok
```json
Content-Type : "application/json"

${Data Format}
```

- Code 400 : Bad Request
```json
Content-Type : "application/json"

{
	"error": "Bad Request",
	"statusCode": 400,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync/repositories/${Repository Name}"
}
```
- Code 401 : Unauthorized
```json
Content-Type : "application/json"

{
	"error": "Unable to retrieve Game Sync Profile",
	"statusCode": 401,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync/repositories/${Repository Name}/"
}

```

---

###### &rarr; **PUT** `/game/sync/repositories/${Repository Name}/${Accessor}`
Description : Update an exisiting entry

##### Auth Type : `Bearer`
##### Required Privileges : [`game-sync`]

##### Body 

> **NOTE** Exclude Accessor from the body

```json
Content-Type : "application/json"

${Data Format} 
```

##### Responses

- Code 200 : Ok
```json
Content-Type : "application/json"

${Data Format}
```

- Code 400 : Bad Request
```json
Content-Type : "application/json"

{
	"error": "Bad Request",
	"statusCode": 400,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync/repositories/${Repository Name}/${Accessor}"
}
```
- Code 404 : Not Found
```json
Content-Type : "application/json"

{
	"error": "Not Found",
	"statusCode": 404,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync/repositories/${Repository Name}/${Accessor}"
}
```
- Code 401 : Unauthorized
```json
Content-Type : "application/json"

{
	"error": "Unable to retrieve Game Sync Profile",
	"statusCode": 401,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync/repositories/${Repository Name}/${Accessor}"
}

```

---

###### &rarr; **DELETE** `/game/sync/repositories/${Repository Name}/${Accessor}`
Description : Delete an entry

##### Auth Type : `Bearer`
##### Required Privileges : [`game-sync`]

##### Responses

- Code 200 : Ok
```json
Content-Type : "application/json"

${Data Format}
```

- Code 404 : Not Found
```json
Content-Type : "application/json"

{
	"error": "Not Found",
	"statusCode": 404,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync/repositories/${Repository Name}/${Accessor}"
}
```
- Code 401 : Unauthorized
```json
Content-Type : "application/json"

{
	"error": "Unable to retrieve Game Sync Profile",
	"statusCode": 401,
	"timestamp": "2023-11-17T19:15:39.033Z",
	"path": "/game/sync/repositories/${Repository Name}/${Accessor}"
}

```
---


