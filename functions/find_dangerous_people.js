import fs from "fs";

export default async function findDangerousPeople(){
    let allAges = []
    for (let i; i<= 120; i++){
        allAges.push({i: []})
    }
    fs.readFile("./TRANSCRIPTION.json", 'utf8', (err, data)=>{
        const users = JSON.parse(data)      
        if (err){
            console.error('Error reading file:', err);
        }
        for (let object of users){
            let dangerLevel = 0
            for (let word of object["content"]){
                if ((word === "death") || (word === "knife") || (word === "bomb") || (word === "attack")){
                    dangerLevel ++;
                }
            }
            allAges[object["age"]].push(dangerLevel);
        };
        let top1 = 0
        let top2 = 0
        let top3 = 0
        for (let age of allAges){
            let average = sum(age)/ age.length;
            if (average > top1){
                top1 = average
            } else if (average > top2){
                top2 = average
            } else if (average > top3){
                top3 = average
            }
        }
        fs.readFile("./TRANSCRIPTION.json", 'utf8', (err, data)=>{
            const user = JSON.parse(data)
            
        })

    })
}