//2d array
//Os and spaces or emojis and spaces/empty?
//console.log to render

//hardcode initial state

//Any live cell with fewer than two live neighbours dies
//Any live cell with two or three live neighbours lives on
//Any live cell with more than three live neighbours dies
//Any dead cell with exactly three live neighbours becomes a live cell


let world =  
[
    ['','','','','',''],
    ['','','🐈','','',''],
    ['','🐈','🐈','','',''],
    ['','','🐈','🐈','',''],
    ['','','','','',''],
    ['','','','','','']
    
]
console.log(world)

function GameOfLifeStep(world) {
    let newWorld = world
    console.log(world.length)
    for (let row = 0; row <= world.length; row++) {
        for (let col = 0; col <= world[row].length; col++) {
            let counter = 0
        
            if (row - 1 >= 0 && col - 1 >= 0 && row + 1 <= world.length - 1 && col + 1 <= world[row].length - 1 ) {

                if (world[row - 1][col - 1] == '🐈') {
                    counter++
                }

                if (world[row - 1][col] == '🐈' ) {
                    counter++
                }

                if (world[row - 1][col + 1] == '🐈' ) {
                    counter++
                }

                if (world[row][col - 1] == '🐈' ) {
                    counter++
                }

                if (world[row][col + 1] == '🐈' ) {
                    counter++
                }

                if (world[row + 1][col - 1] == '🐈') {
                    counter++
                }

                if (world[row + 1][col] == '🐈') {
                    counter++
                }

                if (world[row + 1][col + 1] == '🐈') {
                    counter++
                }
                console.log(counter, ' + ', col, ' + ', row)
                if (world[row][col] == '🐈' && (counter < 2 || counter > 3)) {
                    newWorld[row][col] = ''
                }   else if (world[row][col] == '🐈' && (counter == 2 || counter == 3)) {
                    newWorld[row][col] = '🐈'
                } else if (world[row][col] == '' && counter == 3)  {
                    newWorld[row][col] = '🐈'
                }
            }
            
            
        }
    }
    console.log(newWorld)
    world = newWorld
    return world
}




for (let i = 0; i < 5; i++) {
    GameOfLifeStep(world)
    
     
}