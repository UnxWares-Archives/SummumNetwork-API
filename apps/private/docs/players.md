# Players Sync Documentation

## Endpoints

###### &rarr; **GET** `/game/player/${uuid}`
Description : Return Player informations

##### Auth Type : `Bearer`
##### Required Privileges : [`players`]

##### Responses

- Code 200 : Player Found
```json
Content-Type : "application/json"

{
    "uuid": "c6814f8b-78a0-4523-b16e-dc718640b56c",
    "name": "User_",
    "banned": true,
    "bannedUntil": "2024-01-15T08:30:20.123Z",
    "bansAmount": 1,
    "lastLogin": "2024-07-11T10:05:37.789Z",
    "patreon": {
        "isPatron": true,
        "type": "member",
        "until": "2024-03-07T14:45:10.987Z"
    },
    "gameProfiles": {
        "skyblockProfileUuid": "fb12517c-879a-423a-875c-a31c98b3eeda",
        "apocalypseProfileUuid": "700b6565-f4ec-4051-968c-1dc1ac6b7de5",
        "survivalProfileUuid": "a23286c6-742f-4f9d-86a2-106348125734"
    },
    "createdAT": "2023-11-17T19:15:39.033Z"
}
```
- Code 404 : Player Not Found
```json
Content-Type : "application/json"

{
	"error": "Cannot find Player",
	"statusCode": 404,
	"timestamp": "2023-12-14T21:15:56.916Z",
	"path": "/game/player/${uuid}"
}
```
---

###### &rarr; **GET** `/game/player/${uuid}/bans`
Description : Return Player bans informations

##### Auth Type : `Bearer`
##### Required Privileges : [`players`]

##### Responses

- Code 200 : Ok
```json
Content-Type : "application/json"

[
    {
        "playerUuid": "c6814f8b-78a0-4523-b16e-dc718640b56c",
        "bannedUntil": "2024-01-15T08:30:20.123Z",
        "reason": "Automatically banned by the Anti-Cheat",
        "bannedBy": "9ad74993-841e-4ddb-b586-13d95749a6d3",
        "createdAT": "2023-11-17T19:15:39.033Z"
    }
]
```
---

