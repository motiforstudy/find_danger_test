import input from "analiza-sync";
import fs from "fs";

export default async function searchPeopleByAge(){
    try{
        fs.readFile("./PEOPLE.json", 'utf8', (err, data)=>{
        const users = JSON.parse(data)
            if (err){
                console.error('Error reading file:', err);
            }
            let userChoosenNmae = input("please enter the age that you want to check: ")
            let changeToNumber = Number(userChoosenNmae)
            for (let object of users){
                if (changeToNumber === object["age"]){
                    return console.log(object);
                }
            }
            console.log("the age that you looking for is not found")
        })
    } catch(error){
        console.log(error);
    }
}