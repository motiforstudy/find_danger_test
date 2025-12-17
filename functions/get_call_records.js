import fs from "fs";

export default async function getCallRecords(){
    try{
    let result = await fetch("https://spiestestserver-j49p.onrender.com/transcriptions");
    let data = await result.json()
    fs.promises.writeFile('TRANSCRIPTIONS.json', JSON.stringify(data))
    console.log(data);
    } catch (error){
        console.log(error);
    }
}