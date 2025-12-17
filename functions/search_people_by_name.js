import input from "analiza-sync";
import fs from "fs";

export default async function searchPeopleByName(){
    await fs.readFile("./PEOPLE.json", 'utf8', (err, data)=>{
        const users = JSON.parse(data)
        if (err){
            console.error('Error reading file:', err);
        }
        let userChoosenNmae = input("please enter the name that you want to check: ")
        for (let object of users){
            if (userChoosenNmae === object["name"]){
                return console.log(object);
            }
        }
        console.log("the name that you looking for is not found")
    })
}