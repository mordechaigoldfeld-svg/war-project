import {test,describe,mock}from "node:test"
import assert from "node:assert"
import game_dal from "../DAL/game_dal.js"
import {initGame,currentGame} from "../SERVICE/game_service.js"
import map_dal from "../DAL/map_dal.js"


    const fakeData = {
  "_id": {
    "$oid": "6a8af0a36a3b225f4f30e707"
  },
  "playerName": "test",
  "round": 1,
  "phase": "reinforce",
  "status": "playing",
  "winner": null,
  "territories": [
    {
      "id": 1,
      "name": "טריפולי",
      "x": 63,
      "y": 4,
      "neighbors": [
        2,
        3
      ],
      "startOwner": "computer",
      "distanceFromComputerHQ": 1,
      "distanceFromPlayerHQ": 6,
      "soldiers": 3,
      "owner": "computer"
    },
    {
      "id": 2,
      "name": "ביירות",
      "x": 50.8,
      "y": 13,
      "neighbors": [
        1,
        4,
        5
      ],
      "startOwner": "computer",
      "headquarters": true,
      "distanceFromComputerHQ": 0,
      "distanceFromPlayerHQ": 6,
      "soldiers": 8,
      "owner": "computer"
    },
    {
      "id": 3,
      "name": "בעלבכ",
      "x": 70.3,
      "y": 8,
      "neighbors": [
        1,
        5,
        9
      ],
      "startOwner": "computer",
      "distanceFromComputerHQ": 2,
      "distanceFromPlayerHQ": 5,
      "soldiers": 3,
      "owner": "computer"
    },
    {
      "id": 4,
      "name": "צידון",
      "x": 48.8,
      "y": 16.5,
      "neighbors": [
        2,
        5,
        6,
        7
      ],
      "startOwner": "computer",
      "distanceFromComputerHQ": 1,
      "distanceFromPlayerHQ": 5,
      "soldiers": 3,
      "owner": "computer"
    },
    {
      "id": 5,
      "name": "זחלה",
      "x": 62.5,
      "y": 12,
      "neighbors": [
        2,
        3,
        4,
        6,
        9
      ],
      "startOwner": "computer",
      "distanceFromComputerHQ": 1,
      "distanceFromPlayerHQ": 5,
      "soldiers": 3,
      "owner": "computer"
    },
    {
      "id": 6,
      "name": "נבטיה",
      "x": 53.7,
      "y": 19,
      "neighbors": [
        4,
        5,
        7,
        8,
        9
      ],
      "startOwner": "computer",
      "distanceFromComputerHQ": 2,
      "distanceFromPlayerHQ": 5,
      "soldiers": 3,
      "owner": "computer"
    },
    {
      "id": 7,
      "name": "צור",
      "x": 45.9,
      "y": 21,
      "neighbors": [
        4,
        6,
        8,
        10
      ],
      "startOwner": "computer",
      "distanceFromComputerHQ": 2,
      "distanceFromPlayerHQ": 4,
      "soldiers": 3,
      "owner": "computer"
    },
    {
      "id": 8,
      "name": "בינת ג׳בייל",
      "x": 50.8,
      "y": 23.5,
      "neighbors": [
        6,
        7,
        9,
        10
      ],
      "startOwner": "computer",
      "distanceFromComputerHQ": 3,
      "distanceFromPlayerHQ": 4,
      "soldiers": 3,
      "owner": "computer"
    },
    {
      "id": 9,
      "name": "מרג׳ עיון",
      "x": 60.5,
      "y": 22,
      "neighbors": [
        3,
        5,
        6,
        8,
        12
      ],
      "startOwner": "computer",
      "distanceFromComputerHQ": 2,
      "distanceFromPlayerHQ": 4,
      "soldiers": 3,
      "owner": "computer"
    },
    {
      "id": 10,
      "name": "נהריה",
      "x": 43.9,
      "y": 35.2,
      "neighbors": [
        7,
        8,
        11,
        13
      ],
      "startOwner": "player",
      "distanceFromComputerHQ": 3,
      "distanceFromPlayerHQ": 3,
      "soldiers": 3,
      "owner": "player"
    },
    {
      "id": 11,
      "name": "צפת",
      "x": 61.5,
      "y": 31.9,
      "neighbors": [
        10,
        12,
        13,
        14
      ],
      "startOwner": "player",
      "distanceFromComputerHQ": 4,
      "distanceFromPlayerHQ": 3,
      "soldiers": 3,
      "owner": "player"
    },
    {
      "id": 12,
      "name": "קריית שמונה",
      "x": 68.4,
      "y": 27.3,
      "neighbors": [
        9,
        11,
        14
      ],
      "startOwner": "player",
      "distanceFromComputerHQ": 3,
      "distanceFromPlayerHQ": 3,
      "soldiers": 3,
      "owner": "player"
    },
    {
      "id": 13,
      "name": "חיפה",
      "x": 39.7,
      "y": 41.3,
      "neighbors": [
        10,
        11,
        15,
        16
      ],
      "startOwner": "player",
      "distanceFromComputerHQ": 4,
      "distanceFromPlayerHQ": 2,
      "soldiers": 3,
      "owner": "player"
    },
    {
      "id": 14,
      "name": "טבריה",
      "x": 66.4,
      "y": 33.5,
      "neighbors": [
        11,
        12,
        16
      ],
      "startOwner": "player",
      "distanceFromComputerHQ": 4,
      "distanceFromPlayerHQ": 2,
      "soldiers": 3,
      "owner": "player"
    },
    {
      "id": 15,
      "name": "נתניה",
      "x": 34.2,
      "y": 50,
      "neighbors": [
        13,
        18
      ],
      "startOwner": "player",
      "distanceFromComputerHQ": 5,
      "distanceFromPlayerHQ": 2,
      "soldiers": 3,
      "owner": "player"
    },
    {
      "id": 16,
      "name": "עפולה",
      "x": 53.7,
      "y": 40.4,
      "neighbors": [
        13,
        14,
        17,
        18
      ],
      "startOwner": "player",
      "distanceFromComputerHQ": 5,
      "distanceFromPlayerHQ": 1,
      "soldiers": 3,
      "owner": "player"
    },
    {
      "id": 17,
      "name": "ירושלים",
      "x": 50.8,
      "y": 56.6,
      "neighbors": [
        16,
        18,
        20
      ],
      "startOwner": "player",
      "headquarters": true,
      "distanceFromComputerHQ": 6,
      "distanceFromPlayerHQ": 0,
      "soldiers": 8,
      "owner": "player"
    },
    {
      "id": 18,
      "name": "תל אביב",
      "x": 29.3,
      "y": 57.3,
      "neighbors": [
        15,
        16,
        17,
        19
      ],
      "startOwner": "player",
      "distanceFromComputerHQ": 6,
      "distanceFromPlayerHQ": 1,
      "soldiers": 3,
      "owner": "player"
    },
    {
      "id": 19,
      "name": "באר שבע",
      "x": 39.1,
      "y": 71.6,
      "neighbors": [
        18,
        20,
        21
      ],
      "startOwner": "player",
      "distanceFromComputerHQ": 7,
      "distanceFromPlayerHQ": 2,
      "soldiers": 3,
      "owner": "player"
    },
    {
      "id": 20,
      "name": "חברון",
      "x": 48.8,
      "y": 61.8,
      "neighbors": [
        17,
        19,
        21
      ],
      "startOwner": "player",
      "distanceFromComputerHQ": 7,
      "distanceFromPlayerHQ": 1,
      "soldiers": 3,
      "owner": "player"
    },
    {
      "id": 21,
      "name": "אילת",
      "x": 42.7,
      "y": 98.7,
      "neighbors": [
        19,
        20
      ],
      "startOwner": "player",
      "distanceFromComputerHQ": 8,
      "distanceFromPlayerHQ": 2,
      "soldiers": 3,
      "owner": "player"
    }
  ]
}
    const fakeMap = [
  {
    id: 1,
    name: 'טריפולי',
    x: 63,
    y: 4,
    neighbors: [ 2, 3 ],
    startOwner: 'computer',
    distanceFromComputerHQ: 1,
    distanceFromPlayerHQ: 6,
    soldiers: 3,
    owner: 'computer'
  },
  {
    id: 2,
    name: 'ביירות',
    x: 50.8,
    y: 13,
    neighbors: [ 1, 4, 5 ],
    startOwner: 'computer',
    headquarters: true,
    distanceFromComputerHQ: 0,
    distanceFromPlayerHQ: 6,
    soldiers: 8,
    owner: 'computer'
  },
  {
    id: 3,
    name: 'בעלבכ',
    x: 70.3,
    y: 8,
    neighbors: [ 1, 5, 9 ],
    startOwner: 'computer',
    distanceFromComputerHQ: 2,
    distanceFromPlayerHQ: 5,
    soldiers: 3,
    owner: 'computer'
  },
  {
    id: 4,
    name: 'צידון',
    x: 48.8,
    y: 16.5,
    neighbors: [ 2, 5, 6, 7 ],
    startOwner: 'computer',
    distanceFromComputerHQ: 1,
    distanceFromPlayerHQ: 5,
    soldiers: 3,
    owner: 'computer'
  },
  {
    id: 5,
    name: 'זחלה',
    x: 62.5,
    y: 12,
    neighbors: [ 2, 3, 4, 6, 9 ],
    startOwner: 'computer',
    distanceFromComputerHQ: 1,
    distanceFromPlayerHQ: 5,
    soldiers: 3,
    owner: 'computer'
  },
  {
    id: 6,
    name: 'נבטיה',
    x: 53.7,
    y: 19,
    neighbors: [ 4, 5, 7, 8, 9 ],
    startOwner: 'computer',
    distanceFromComputerHQ: 2,
    distanceFromPlayerHQ: 5,
    soldiers: 3,
    owner: 'computer'
  },
  {
    id: 7,
    name: 'צור',
    x: 45.9,
    y: 21,
    neighbors: [ 4, 6, 8, 10 ],
    startOwner: 'computer',
    distanceFromComputerHQ: 2,
    distanceFromPlayerHQ: 4,
    soldiers: 3,
    owner: 'computer'
  },
  {
    id: 8,
    name: 'בינת ג׳בייל',
    x: 50.8,
    y: 23.5,
    neighbors: [ 6, 7, 9, 10 ],
    startOwner: 'computer',
    distanceFromComputerHQ: 3,
    distanceFromPlayerHQ: 4,
    soldiers: 3,
    owner: 'computer'
  },
  {
    id: 9,
    name: 'מרג׳ עיון',
    x: 60.5,
    y: 22,
    neighbors: [ 3, 5, 6, 8, 12 ],
    startOwner: 'computer',
    distanceFromComputerHQ: 2,
    distanceFromPlayerHQ: 4,
    soldiers: 3,
    owner: 'computer'
  },
  {
    id: 10,
    name: 'נהריה',
    x: 43.9,
    y: 35.2,
    neighbors: [ 7, 8, 11, 13 ],
    startOwner: 'player',
    distanceFromComputerHQ: 3,
    distanceFromPlayerHQ: 3,
    soldiers: 3,
    owner: 'player'
  },
  {
    id: 11,
    name: 'צפת',
    x: 61.5,
    y: 31.9,
    neighbors: [ 10, 12, 13, 14 ],
    startOwner: 'player',
    distanceFromComputerHQ: 4,
    distanceFromPlayerHQ: 3,
    soldiers: 3,
    owner: 'player'
  },
  {
    id: 12,
    name: 'קריית שמונה',
    x: 68.4,
    y: 27.3,
    neighbors: [ 9, 11, 14 ],
    startOwner: 'player',
    distanceFromComputerHQ: 3,
    distanceFromPlayerHQ: 3,
    soldiers: 3,
    owner: 'player'
  },
  {
    id: 13,
    name: 'חיפה',
    x: 39.7,
    y: 41.3,
    neighbors: [ 10, 11, 15, 16 ],
    startOwner: 'player',
    distanceFromComputerHQ: 4,
    distanceFromPlayerHQ: 2,
    soldiers: 3,
    owner: 'player'
  },
  {
    id: 14,
    name: 'טבריה',
    x: 66.4,
    y: 33.5,
    neighbors: [ 11, 12, 16 ],
    startOwner: 'player',
    distanceFromComputerHQ: 4,
    distanceFromPlayerHQ: 2,
    soldiers: 3,
    owner: 'player'
  },
  {
    id: 15,
    name: 'נתניה',
    x: 34.2,
    y: 50,
    neighbors: [ 13, 18 ],
    startOwner: 'player',
    distanceFromComputerHQ: 5,
    distanceFromPlayerHQ: 2,
    soldiers: 3,
    owner: 'player'
  },
  {
    id: 16,
    name: 'עפולה',
    x: 53.7,
    y: 40.4,
    neighbors: [ 13, 14, 17, 18 ],
    startOwner: 'player',
    distanceFromComputerHQ: 5,
    distanceFromPlayerHQ: 1,
    soldiers: 3,
    owner: 'player'
  },
  {
    id: 17,
    name: 'ירושלים',
    x: 50.8,
    y: 56.6,
    neighbors: [ 16, 18, 20 ],
    startOwner: 'player',
    headquarters: true,
    distanceFromComputerHQ: 6,
    distanceFromPlayerHQ: 0,
    soldiers: 8,
    owner: 'player'
  },
  {
    id: 18,
    name: 'תל אביב',
    x: 29.3,
    y: 57.3,
    neighbors: [ 15, 16, 17, 19 ],
    startOwner: 'player',
    distanceFromComputerHQ: 6,
    distanceFromPlayerHQ: 1,
    soldiers: 3,
    owner: 'player'
  },
  {
    id: 19,
    name: 'באר שבע',
    x: 39.1,
    y: 71.6,
    neighbors: [ 18, 20, 21 ],
    startOwner: 'player',
    distanceFromComputerHQ: 7,
    distanceFromPlayerHQ: 2,
    soldiers: 3,
    owner: 'player'
  },
  {
    id: 20,
    name: 'חברון',
    x: 48.8,
    y: 61.8,
    neighbors: [ 17, 19, 21 ],
    startOwner: 'player',
    distanceFromComputerHQ: 7,
    distanceFromPlayerHQ: 1,
    soldiers: 3,
    owner: 'player'
  },
  {
    id: 21,
    name: 'אילת',
    x: 42.7,
    y: 98.7,
    neighbors: [ 19, 20 ],
    startOwner: 'player',
    distanceFromComputerHQ: 8,
    distanceFromPlayerHQ: 2,
    soldiers: 3,
    owner: 'player'
  }
]
   

describe("init game function",async()=>{

 mock.method(
        game_dal,
        "insertNewGame",
        ()=>{return fakeData}
    )
    mock.method(
        map_dal,
        "getMap",
        ()=>{return fakeMap}
    )
    test("return a game obj with the current id",async()=>{

        const newGame = await initGame("test")
        assert.deepStrictEqual(newGame,fakeData)
    })
  

    

})




describe("get current round",()=>{

    test("return the current round",async()=>{

      mock.method(
        game_dal,
        "getCurrentGame",
        ()=>{return fakeData}
      )

      const current = await currentGame()
      assert.deepStrictEqual(current,fakeData)

    })

})

 