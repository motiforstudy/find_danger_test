import fs from "fs";

export default async function getPeopleList(){
    try{
    let result = await fetch("https://spiestestserver-j49p.onrender.com/people");
    let data = await result.json()
    fs.promises.writeFile('PEOPLE.json', JSON.stringify(data))
    console.log(data);
    } catch (error){
        console.log("you have a problam" ,error);
    }
}